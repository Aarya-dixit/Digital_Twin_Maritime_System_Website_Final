import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, Polyline, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '../../store/useStore';
import type { Terminal, Vessel } from '../../types';
import { GLOBAL_PORTS } from '../../data/globalPorts';
import 'leaflet/dist/leaflet.css';

// SVG Vessel Marker Generator
const createVesselIcon = (vessel: Vessel, isSelected: boolean) => {
  const color = vessel.health.anomalyRisk > 25 ? '#f87171' : '#22d3ee'; // red if anomaly risk > 25%, else cyan
  const glow = isSelected 
    ? `filter: drop-shadow(0 0 10px ${color});` 
    : `filter: drop-shadow(0 0 4px ${color}88);`;
  
  // Custom SVG path for a modern cargo ship/vessel shape pointing UP
  const svgHtml = `
    <div class="vessel-marker-container" style="transform: rotate(${vessel.telemetry.heading}deg);">
      ${isSelected ? '<div class="vessel-marker-ring"></div>' : ''}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="${glow}">
        <path d="M12 2L6 10V20C6 21.1046 6.89543 22 8 22H16C17.1046 22 18 21.1046 18 20V10L12 2Z" fill="${color}" fill-opacity="0.3" stroke="${color}" stroke-width="2"/>
        <circle cx="12" cy="14" r="2.5" fill="${color}"/>
        <line x1="12" y1="2" x2="12" y2="10" stroke="${color}" stroke-dasharray="1 1"/>
      </svg>
    </div>
  `;

  return L.divIcon({
    className: 'custom-vessel-marker',
    html: svgHtml,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// Component to dynamically pan/zoom map on state center change
const MapUpdater: React.FC = () => {
  const map = useMap();
  const { mapCenter, mapZoom } = useStore();

  useEffect(() => {
    map.setView([mapCenter.lat, mapCenter.lng], mapZoom, {
      animate: true,
      duration: 1.0,
    });
  }, [mapCenter, mapZoom, map]);

  return null;
};

// Component to handle map pan/zoom events and update global state
const MapEventsHandler: React.FC = () => {
  const { setMapCenter, setMapZoom } = useStore();
  
  useMapEvents({
    moveend: (e) => {
      const map = e.target;
      const center = map.getCenter();
      setMapCenter({ lat: center.lat, lng: center.lng });
      setMapZoom(map.getZoom());
    },
  });
  
  return null;
};

export const PortMap: React.FC = () => {
  const {
    vessels,
    terminals,
    selectedVesselId,
    selectVessel,
    layers,
    mapCenter,
    mapZoom,
  } = useStore();

  // Highlight/Select helper
  const handleMarkerClick = (vesselId: string) => {
    selectVessel(vesselId);
  };

  // JNPT Anchorage Area Polygon
  const anchoragePolygon: [number, number][] = [
    [18.975, 72.775],
    [18.975, 72.810],
    [18.950, 72.810],
    [18.950, 72.775],
  ];

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy-950">
      <MapContainer
        center={[mapCenter.lat, mapCenter.lng]}
        zoom={mapZoom}
        zoomControl={false}
        className="w-full h-full"
      >
        {/* Dark theme tile layer for VTS aesthetic */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <MapUpdater />
        <MapEventsHandler />

        {/* 1. Terminal Layer */}
        {layers.terminals &&
          terminals.map((terminal: Terminal) => (
            <React.Fragment key={terminal.id}>
              <Polygon
                positions={terminal.polygon.map((p) => [p.lat, p.lng] as [number, number])}
                pathOptions={{
                  color: terminal.color,
                  fillColor: terminal.color,
                  fillOpacity: 0.15,
                  weight: 2,
                  dashArray: '3, 5',
                }}
              />
              <Marker
                position={[terminal.position.lat, terminal.position.lng]}
                icon={L.divIcon({
                  className: 'terminal-label',
                  html: `
                    <div class="px-2 py-0.5 rounded border border-cyan-500/30 bg-[#040f24]/90 text-cyan-400 font-orbitron font-semibold text-[9px] whitespace-nowrap shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                      ${terminal.name} (${terminal.occupiedBerths}/${terminal.berths} B)
                    </div>
                  `,
                  iconSize: [80, 20],
                  iconAnchor: [40, 10],
                })}
              />
            </React.Fragment>
          ))}

        {/* Global Ports Layer */}
        {layers.terminals &&
          GLOBAL_PORTS.map((port) => (
            <Marker
              key={port.id}
              position={[port.position.lat, port.position.lng]}
              icon={L.divIcon({
                className: 'global-port-label',
                html: `
                  <div class="w-2 h-2 rounded-full bg-cyan-500 border border-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                  <div class="absolute left-3 -top-1.5 px-1.5 py-0.5 rounded bg-[#040f24]/80 text-cyan-200 font-orbitron text-[8px] whitespace-nowrap">
                    ${port.name}
                  </div>
                `,
                iconSize: [8, 8],
                iconAnchor: [4, 4],
              })}
            />
          ))}

        {/* 2. Routes & Navigation Channels Layer */}
        {layers.routes && (
          <>
            {/* Anchorage Boundary */}
            <Polygon
              positions={anchoragePolygon}
              pathOptions={{
                color: '#67e8f9',
                fillColor: '#67e8f9',
                fillOpacity: 0.05,
                weight: 1.5,
                dashArray: '5, 5',
              }}
            />
            {/* All Vessel Routes Polylines */}
            {vessels.map((v) => {
              if (v.route && v.route.length > 0) {
                return (
                  <Polyline
                    key={`route-${v.id}`}
                    positions={v.route.map((p) => [p.lat, p.lng] as [number, number])}
                    pathOptions={{
                      color: '#3b82f6', // distinct blue as requested
                      weight: 1.5,
                      opacity: 0.5,
                      dashArray: '5, 8',
                    }}
                  />
                );
              }
              return null;
            })}
          </>
        )}

        {/* Selected Vessel Route Path (drawn when a vessel is selected) */}
        {selectedVesselId && (
          (() => {
            const selectedV = vessels.find((v) => v.id === selectedVesselId);
            if (selectedV && selectedV.route && layers.routes) {
              return (
                <Polyline
                  positions={selectedV.route.map((p) => [p.lat, p.lng] as [number, number])}
                  pathOptions={{
                    color: '#22d3ee',
                    weight: 3,
                    opacity: 0.75,
                    dashArray: '3, 4',
                  }}
                />
              );
            }
            return null;
          })()
        )}

        {/* 3. Vessel Layer */}
        {layers.vessels &&
          vessels.map((vessel: Vessel) => {
            const isSelected = vessel.id === selectedVesselId;
            return (
              <React.Fragment key={vessel.id}>
                {/* Vessel Trail / Breadcrumb */}
                {isSelected && vessel.trail && (
                  <Polyline
                    positions={vessel.trail.map((p) => [p.lat, p.lng] as [number, number])}
                    pathOptions={{
                      color: '#22d3ee',
                      weight: 1.5,
                      opacity: 0.5,
                    }}
                  />
                )}
                
                {/* Vessel Marker */}
                <Marker
                  position={[vessel.position.lat, vessel.position.lng]}
                  icon={createVesselIcon(vessel, isSelected)}
                  eventHandlers={{
                    click: () => handleMarkerClick(vessel.id),
                  }}
                >
                  {/* Floating telemetry popup upon selection */}
                  {isSelected && (
                    <Popup
                      closeOnClick={false}
                      className="glass-popup"
                      position={[vessel.position.lat, vessel.position.lng]}
                    >
                      <div className="glass p-4 rounded border border-cyan-500/30 flex flex-col gap-3 min-w-[280px] text-slate-300 font-mono text-[10.5px] shadow-[0_0_25px_rgba(2,8,24,0.95)] relative overflow-hidden select-none">
                        {/* Corner markers */}
                        <div className="corner-tl" />
                        <div className="corner-br" />
                        
                        {/* Header: Name, Flag, Type */}
                        <div className="flex justify-between items-start border-b border-cyan-500/20 pb-2">
                          <div>
                            <div className="font-orbitron font-bold text-cyan-300 text-[12px] flex items-center gap-1">
                              <span>{vessel.flagEmoji}</span>
                              <span className="tracking-wide">{vessel.name}</span>
                            </div>
                            <span className="text-[8px] text-slate-500 uppercase tracking-widest">
                              {vessel.vesselType} • flag: {vessel.flag}
                            </span>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className={`badge ${
                              vessel.status === 'underway' ? 'badge-green' :
                              vessel.status === 'moored' ? 'badge-blue' :
                              vessel.status === 'anchored' ? 'badge-amber' :
                              vessel.status === 'entering' ? 'badge-cyan' : 'badge-purple'
                            }`}>
                              {vessel.status}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                selectVessel(vessel.id);
                                useStore.getState().setViewMode('inspector');
                              }}
                              className="text-[8px] font-orbitron font-semibold text-cyan-400 bg-cyan-950/50 border border-cyan-500/20 px-1 py-0.5 rounded hover:bg-cyan-400 hover:text-navy-950 transition-all cursor-pointer"
                            >
                              3D INSPECT
                            </button>
                          </div>
                        </div>

                        {/* Specs Grid: IMO, MMSI */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[9px] border-b border-cyan-500/5 pb-2 text-slate-400">
                          <div>
                            <span className="text-slate-600 block text-[8px]">IMO NUMBER</span>
                            <span className="text-slate-200">{vessel.imoNumber}</span>
                          </div>
                          <div>
                            <span className="text-slate-600 block text-[8px]">MMSI</span>
                            <span className="text-slate-200">{vessel.mmsi}</span>
                          </div>
                        </div>

                        {/* Voyage Stats: Origin, Destination, ETA */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[9px] border-b border-cyan-500/5 pb-2 text-slate-400">
                          <div>
                            <span className="text-slate-600 block text-[8px]">DESTINATION</span>
                            <span className="text-cyan-400 font-semibold truncate block max-w-[120px]">{vessel.destination}</span>
                          </div>
                          <div>
                            <span className="text-slate-600 block text-[8px]">ETA SCHEDULE</span>
                            <span className="text-emerald-400 truncate block max-w-[120px]">
                              {new Date(vessel.eta).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} ({new Date(vessel.eta).toLocaleDateString([], {month: 'short', day: 'numeric'})})
                            </span>
                          </div>
                        </div>

                        {/* Telemetry Sensor Grid */}
                        <div className="grid grid-cols-3 gap-x-2 gap-y-2 text-[10px]">
                          <div>
                            <span className="block text-[8px] text-slate-500">SPEED (SOG)</span>
                            <span className="telem-value">{vessel.telemetry.speed} kts</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500">HEADING</span>
                            <span className="telem-value">{vessel.telemetry.heading}°</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500">DRAFT</span>
                            <span className="telem-value">{vessel.telemetry.draft}m</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500">POWER (RPM)</span>
                            <span className="telem-value">{vessel.telemetry.rpm}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500">ENG TEMP</span>
                            <span className="telem-value">{vessel.telemetry.engineTemp}°C</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500">FUEL BURN</span>
                            <span className="telem-value text-amber-400">{vessel.telemetry.fuelConsumption}t/h</span>
                          </div>
                        </div>

                        {/* Cargo & Structural Integrity */}
                        <div className="grid grid-cols-3 gap-x-2 border-t border-cyan-500/10 pt-2 text-[9px] text-slate-400">
                          <div>
                            <span className="text-slate-600 block text-[7.5px]">CARGO CAP</span>
                            <span className="text-slate-200 font-semibold">{vessel.cargo.teuCapacity ? `${(vessel.cargo.teuCapacity/1000).toFixed(1)}k TEU` : 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-slate-600 block text-[7.5px]">HULL HEALTH</span>
                            <span className="text-cyan-400 font-semibold">{vessel.health.hullCondition}%</span>
                          </div>
                          <div>
                            <span className="text-slate-600 block text-[7.5px]">ANOMALY RISK</span>
                            <span className={`font-bold ${vessel.health.anomalyRisk > 20 ? 'text-red-400 animate-blink' : 'text-emerald-400'}`}>
                              {vessel.health.anomalyRisk}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  )}
                </Marker>
              </React.Fragment>
            );
          })}
      </MapContainer>
    </div>
  );
};
