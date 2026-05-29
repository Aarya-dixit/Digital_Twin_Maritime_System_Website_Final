import { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import type { Vessel, Position, VesselStatus } from '../types';

// Helper to move coordinate towards target
function moveTowards(current: Position, target: Position, stepSize: number): { pos: Position; heading: number } {
  const dy = target.lat - current.lat;
  const dx = target.lng - current.lng;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance <= stepSize) {
    const heading = (Math.atan2(dx, dy) * 180) / Math.PI;
    return { pos: target, heading: (heading + 360) % 360 };
  }

  const ratio = stepSize / distance;
  const newLat = current.lat + dy * ratio;
  const newLng = current.lng + dx * ratio;
  const heading = (Math.atan2(dx, dy) * 180) / Math.PI;

  return {
    pos: { lat: newLat, lng: newLng },
    heading: (heading + 360) % 360,
  };
}

export function useSimulationEngine() {
  const {
    vessels,
    isPlaying,
    speedMultiplier,
    currentTime,
    setCurrentTime,
    setVessels,
    addAlert,
    addEvent,
  } = useStore();

  const isPlayingRef = useRef(isPlaying);
  const speedMultiplierRef = useRef(speedMultiplier);
  const vesselsRef = useRef(vessels);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedMultiplierRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    vesselsRef.current = vessels;
  }, [vessels]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPlayingRef.current) return;

      // Update simulation clock
      const timeStepMs = 1000 * speedMultiplierRef.current;
      setCurrentTime(new Date(currentTime.getTime() + timeStepMs));

      // Update vessels
      const updatedVessels = vesselsRef.current.map((vessel: Vessel) => {
        // Moored and Anchored vessels float slightly, or undergo loading/unloading
        if (vessel.status === 'moored' || vessel.status === 'anchored') {
          // Slight telemetry fluctuation
          const speedNoise = (Math.random() - 0.5) * 0.05;
          const currentSpeed = Math.max(0, (vessel.status === 'anchored' ? 0.2 : 0) + speedNoise);
          const currentHeading = (vessel.telemetry.heading + (Math.random() - 0.5) * 2 + 360) % 360;

          // Cargo loading/unloading progress
          let currentTEU = vessel.cargo.currentTEU;
          let loadingStatus = vessel.cargo.loadingStatus;
          if (vessel.status === 'moored') {
            if (loadingStatus === 'unloading') {
              currentTEU = Math.max(0, currentTEU - Math.round(5 * speedMultiplierRef.current));
              if (currentTEU === 0) {
                loadingStatus = 'idle';
                addEvent({
                  type: 'cargo_ops',
                  message: `${vessel.name} finished discharging cargo.`,
                  vesselName: vessel.name,
                  icon: 'Container',
                });
              }
            } else if (loadingStatus === 'loading') {
              currentTEU = Math.min(vessel.cargo.teuCapacity, currentTEU + Math.round(5 * speedMultiplierRef.current));
              if (currentTEU === vessel.cargo.teuCapacity) {
                loadingStatus = 'idle';
                addEvent({
                  type: 'cargo_ops',
                  message: `${vessel.name} completed cargo loading operations.`,
                  vesselName: vessel.name,
                  icon: 'Container',
                });
              }
            }
          }

          // Fluctuations
          const rpm = 0;
          const engineTemp = Math.max(35, vessel.telemetry.engineTemp - 0.1 * speedMultiplierRef.current);
          const fuel = Math.max(0.4, vessel.telemetry.fuelConsumption + (Math.random() - 0.5) * 0.02);

          return {
            ...vessel,
            telemetry: {
              ...vessel.telemetry,
              speed: parseFloat(currentSpeed.toFixed(1)),
              heading: Math.round(currentHeading),
              rpm,
              engineTemp: Math.round(engineTemp),
              fuelConsumption: parseFloat(fuel.toFixed(2)),
            },
            cargo: {
              ...vessel.cargo,
              currentTEU,
              utilization: vessel.cargo.teuCapacity > 0 ? Math.round((currentTEU / vessel.cargo.teuCapacity) * 100) : 0,
              loadingStatus,
            },
          };
        }

        // Active vessel moving along route
        const currentPos = vessel.position;
        // Find current route waypoint target
        // We find the waypoint closest to current, then aim for the NEXT one.
        let targetIndex = 0;
        let minDistance = Infinity;

        // Find the index of waypoint we are closest to
        vessel.route.forEach((wp, idx) => {
          const dx = wp.lng - currentPos.lng;
          const dy = wp.lat - currentPos.lat;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < minDistance) {
            minDistance = dist;
            targetIndex = idx;
          }
        });

        // Target waypoint is the next one, if exists
        let nextTargetIdx = targetIndex + 1;
        if (nextTargetIdx >= vessel.route.length) {
          nextTargetIdx = vessel.route.length - 1;
        }

        const targetWaypoint = vessel.route[nextTargetIdx];
        
        // Speed in knots translates to stepSize in degrees.
        // Scale to make movement visible at reasonable timeline speeds.
        const baseSpeedDegrees = 0.00012; // visual tuning factor
        const stepSize = (vessel.telemetry.speed / 10) * baseSpeedDegrees * speedMultiplierRef.current;

        const { pos: nextPos, heading: nextHeading } = moveTowards(currentPos, targetWaypoint, stepSize);

        // Telemetry update with some minor fluctuations
        const rpmNoise = (Math.random() - 0.5) * 3;
        const speedNoise = (Math.random() - 0.5) * 0.2;
        const currentSpeed = Math.max(3.0, vessel.telemetry.speed + speedNoise);
        const currentRPM = Math.max(40, Math.round(vessel.telemetry.rpm + rpmNoise));
        const fuelConsumption = parseFloat((currentSpeed * 0.35 + (Math.random() - 0.5) * 0.1).toFixed(2));
        
        // Random vibration trigger for engine alerts
        let vibration = vessel.telemetry.vibration;
        if (vessel.id === 'v005' && Math.random() > 0.8) {
          vibration = parseFloat((vibration + (Math.random() - 0.3) * 0.15).toFixed(2));
          if (vibration > 2.5) {
            addAlert({
              severity: 'critical',
              title: `${vessel.name} Engine Vibration High`,
              message: `Telemetry report: Vibration level is ${vibration} mm/s. Safe limit: 1.5 mm/s.`,
              vesselId: vessel.id,
              vesselName: vessel.name,
            });
          }
        } else {
          vibration = parseFloat(Math.max(0.4, vibration + (Math.random() - 0.5) * 0.05).toFixed(2));
        }

        // Anomaly / risk scores simulation fluctuation
        const riskDelta = (Math.random() - 0.5) * 0.5;
        const riskScore = Math.max(2, Math.min(95, vessel.health.riskScore + riskDelta));
        const anomalyRisk = Math.max(1, Math.min(90, vessel.health.anomalyRisk + riskDelta));

        // Create random alerts/events occasionally
        if (Math.random() > 0.99) {
          addEvent({
            type: 'speed_change',
            message: `${vessel.name} adjusted velocity to ${currentSpeed.toFixed(1)} knots.`,
            vesselName: vessel.name,
            icon: 'Compass',
          });
        }

        // Check if vessel reached the terminal / destination waypoint
        const distToFinal = Math.sqrt(
          Math.pow(nextPos.lat - vessel.route[vessel.route.length - 1].lat, 2) +
          Math.pow(nextPos.lng - vessel.route[vessel.route.length - 1].lng, 2)
        );

        let status: VesselStatus = vessel.status;
        let cargoLoading = vessel.cargo.loadingStatus;
        if (distToFinal < 0.001) {
          status = 'moored';
          cargoLoading = 'unloading';
          addEvent({
            type: 'vessel_docked',
            message: `${vessel.name} has arrived and safely docked at ${vessel.destination}. Cargo discharge underway.`,
            vesselName: vessel.name,
            icon: 'Anchor',
          });
          addAlert({
            severity: 'low',
            title: `${vessel.name} Berthed`,
            message: `Vessel has completed voyage from ${vessel.origin} and is moored.`,
            vesselId: vessel.id,
            vesselName: vessel.name,
          });
        }

        // Check trail update
        const newTrail = [...vessel.trail, nextPos];
        if (newTrail.length > 50) newTrail.shift();

        return {
          ...vessel,
          position: nextPos,
          status,
          trail: newTrail,
          telemetry: {
            ...vessel.telemetry,
            speed: parseFloat(currentSpeed.toFixed(1)),
            heading: Math.round(nextHeading),
            rpm: currentRPM,
            fuelConsumption,
            vibration,
          },
          health: {
            ...vessel.health,
            riskScore: Math.round(riskScore),
            anomalyRisk: Math.round(anomalyRisk),
          },
          cargo: {
            ...vessel.cargo,
            loadingStatus: cargoLoading,
          },
        };
      });

      setVessels(updatedVessels);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTime, setCurrentTime, setVessels, addAlert, addEvent]);
}
