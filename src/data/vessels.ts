import type { Vessel } from '../types';

export const INITIAL_VESSELS: Vessel[] = [
  {
    "id": "v001",
    "name": "MSC SHREYA",
    "imoNumber": "IMO 9780792",
    "mmsi": "477316700",
    "flag": "Panama",
    "flagEmoji": "\ud83c\uddf5\ud83c\udde6",
    "vesselType": "container",
    "callSign": "HPBC4",
    "grossTonnage": 141000,
    "deadweightTonnage": 153000,
    "length": 366,
    "beam": 51,
    "yearBuilt": 2019,
    "shipOperator": "Mediterranean Shipping Company",
    "destination": "JNPT-BMCT",
    "origin": "Singapore",
    "eta": "2026-05-29T18:30:00",
    "telemetry": {
      "speed": 18.4,
      "rpm": 82,
      "engineTemp": 78,
      "fuelConsumption": 4.2,
      "draft": 13.2,
      "thrust": 74,
      "vibration": 1.2,
      "seaTemp": 28.4,
      "heading": 304
    },
    "health": {
      "hullCondition": 87,
      "engineCondition": 92,
      "propellerCondition": 89,
      "rudderCondition": 94,
      "riskScore": 12,
      "anomalyRisk": 8,
      "nextMaintenanceDays": 45,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 14000,
      "currentTEU": 11200,
      "utilization": 80,
      "cargoType": "General Container",
      "terminalAssignment": "BMCT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 1.5,
      "lng": 103.0
    },
    "trail": [
      {
        "lat": 1.25,
        "lng": 103.8
      },
      {
        "lat": 1.5,
        "lng": 103.0
      }
    ],
    "route": [
      {
        "lat": 1.25,
        "lng": 103.8
      },
      {
        "lat": 1.5,
        "lng": 103.0
      },
      {
        "lat": 3.5,
        "lng": 100.0
      },
      {
        "lat": 5.8,
        "lng": 97.5
      },
      {
        "lat": 6.0,
        "lng": 93.0
      },
      {
        "lat": 5.5,
        "lng": 82.0
      },
      {
        "lat": 5.5,
        "lng": 80.0
      },
      {
        "lat": 6.5,
        "lng": 77.0
      },
      {
        "lat": 10.0,
        "lng": 74.5
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v002",
    "name": "EVER GLORY",
    "imoNumber": "IMO 9809005",
    "mmsi": "357129000",
    "flag": "Liberia",
    "flagEmoji": "\ud83c\uddf1\ud83c\uddf7",
    "vesselType": "container",
    "callSign": "A8VT6",
    "grossTonnage": 185000,
    "deadweightTonnage": 198000,
    "length": 400,
    "beam": 59,
    "yearBuilt": 2021,
    "shipOperator": "Evergreen Marine Corporation",
    "destination": "JNPT-NSICT",
    "origin": "Port Klang",
    "eta": "2026-05-29T21:00:00",
    "telemetry": {
      "speed": 16.2,
      "rpm": 60,
      "engineTemp": 42,
      "fuelConsumption": 0.8,
      "draft": 14.8,
      "thrust": 0,
      "vibration": 0.3,
      "seaTemp": 28.1,
      "heading": 313
    },
    "health": {
      "hullCondition": 94,
      "engineCondition": 96,
      "propellerCondition": 95,
      "rudderCondition": 97,
      "riskScore": 5,
      "anomalyRisk": 3,
      "nextMaintenanceDays": 120,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 23964,
      "currentTEU": 19200,
      "utilization": 80,
      "cargoType": "General Container",
      "terminalAssignment": "NSICT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 3.5,
      "lng": 100.0
    },
    "trail": [
      {
        "lat": 3.0,
        "lng": 101.3
      },
      {
        "lat": 3.5,
        "lng": 100.0
      }
    ],
    "route": [
      {
        "lat": 3.0,
        "lng": 101.3
      },
      {
        "lat": 3.5,
        "lng": 100.0
      },
      {
        "lat": 5.8,
        "lng": 97.5
      },
      {
        "lat": 6.0,
        "lng": 93.0
      },
      {
        "lat": 5.5,
        "lng": 82.0
      },
      {
        "lat": 5.5,
        "lng": 80.0
      },
      {
        "lat": 6.5,
        "lng": 77.0
      },
      {
        "lat": 10.0,
        "lng": 74.5
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v003",
    "name": "MAERSK KOLKATA",
    "imoNumber": "IMO 9726555",
    "mmsi": "219036000",
    "flag": "Denmark",
    "flagEmoji": "\ud83c\udde9\ud83c\uddf0",
    "vesselType": "container",
    "callSign": "OXVK2",
    "grossTonnage": 95000,
    "deadweightTonnage": 104000,
    "length": 300,
    "beam": 48,
    "yearBuilt": 2016,
    "shipOperator": "Maersk Line",
    "destination": "JNPT-BMCT",
    "origin": "Hamburg",
    "eta": "2026-05-29T08:00:00",
    "telemetry": {
      "speed": 21.0,
      "rpm": 50,
      "engineTemp": 38,
      "fuelConsumption": 0.5,
      "draft": 12.4,
      "thrust": 0,
      "vibration": 0.1,
      "seaTemp": 28.3,
      "heading": 138
    },
    "health": {
      "hullCondition": 79,
      "engineCondition": 84,
      "propellerCondition": 82,
      "rudderCondition": 88,
      "riskScore": 22,
      "anomalyRisk": 18,
      "nextMaintenanceDays": 12,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 10000,
      "currentTEU": 7800,
      "utilization": 78,
      "cargoType": "Mixed Cargo",
      "terminalAssignment": "BMCT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 28.5,
      "lng": 33.1
    },
    "trail": [
      {
        "lat": 29.9,
        "lng": 32.55
      },
      {
        "lat": 28.5,
        "lng": 33.1
      }
    ],
    "route": [
      {
        "lat": 53.5,
        "lng": 9.9
      },
      {
        "lat": 53.0,
        "lng": 4.0
      },
      {
        "lat": 50.5,
        "lng": 1.0
      },
      {
        "lat": 49.5,
        "lng": -5.0
      },
      {
        "lat": 46.0,
        "lng": -8.0
      },
      {
        "lat": 39.0,
        "lng": -10.0
      },
      {
        "lat": 35.9,
        "lng": -5.5
      },
      {
        "lat": 36.0,
        "lng": -3.0
      },
      {
        "lat": 37.5,
        "lng": 5.0
      },
      {
        "lat": 37.5,
        "lng": 11.0
      },
      {
        "lat": 36.5,
        "lng": 13.0
      },
      {
        "lat": 35.0,
        "lng": 18.0
      },
      {
        "lat": 33.0,
        "lng": 29.0
      },
      {
        "lat": 31.3,
        "lng": 32.3
      },
      {
        "lat": 30.6,
        "lng": 32.3
      },
      {
        "lat": 29.9,
        "lng": 32.55
      },
      {
        "lat": 28.5,
        "lng": 33.1
      },
      {
        "lat": 27.5,
        "lng": 34.0
      },
      {
        "lat": 26.0,
        "lng": 35.0
      },
      {
        "lat": 20.0,
        "lng": 39.0
      },
      {
        "lat": 16.0,
        "lng": 41.0
      },
      {
        "lat": 12.6,
        "lng": 43.3
      },
      {
        "lat": 12.0,
        "lng": 45.0
      },
      {
        "lat": 13.5,
        "lng": 50.0
      },
      {
        "lat": 15.0,
        "lng": 65.0
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v004",
    "name": "CMA CGM MUMBAI",
    "imoNumber": "IMO 9839188",
    "mmsi": "228123456",
    "flag": "France",
    "flagEmoji": "\ud83c\uddeb\ud83c\uddf7",
    "vesselType": "container",
    "callSign": "FNAB3",
    "grossTonnage": 118000,
    "deadweightTonnage": 128000,
    "length": 336,
    "beam": 48,
    "yearBuilt": 2020,
    "shipOperator": "CMA CGM",
    "destination": "JNPT-GTI",
    "origin": "Dubai",
    "eta": "2026-05-29T16:45:00",
    "telemetry": {
      "speed": 14.2,
      "rpm": 54,
      "engineTemp": 72,
      "fuelConsumption": 3.1,
      "draft": 13.8,
      "thrust": 52,
      "vibration": 0.9,
      "seaTemp": 28.6,
      "heading": 152
    },
    "health": {
      "hullCondition": 91,
      "engineCondition": 89,
      "propellerCondition": 93,
      "rudderCondition": 90,
      "riskScore": 14,
      "anomalyRisk": 11,
      "nextMaintenanceDays": 68,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 12000,
      "currentTEU": 9600,
      "utilization": 80,
      "cargoType": "Electronics & Machinery",
      "terminalAssignment": "GTI",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 26.3,
      "lng": 56.3
    },
    "trail": [
      {
        "lat": 25.0,
        "lng": 55.0
      },
      {
        "lat": 26.3,
        "lng": 56.3
      }
    ],
    "route": [
      {
        "lat": 25.0,
        "lng": 55.0
      },
      {
        "lat": 26.3,
        "lng": 56.3
      },
      {
        "lat": 25.0,
        "lng": 57.0
      },
      {
        "lat": 24.0,
        "lng": 60.0
      },
      {
        "lat": 15.0,
        "lng": 65.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v006",
    "name": "COSCO SHIPPING ROSE",
    "imoNumber": "IMO 9795436",
    "mmsi": "477553100",
    "flag": "Hong Kong",
    "flagEmoji": "\ud83c\udded\ud83c\uddf0",
    "vesselType": "container",
    "callSign": "VRKE3",
    "grossTonnage": 130000,
    "deadweightTonnage": 142000,
    "length": 360,
    "beam": 51,
    "yearBuilt": 2018,
    "shipOperator": "COSCO Shipping Lines",
    "destination": "JNPT-NSICT",
    "origin": "Shanghai",
    "eta": "2026-05-29T07:00:00",
    "telemetry": {
      "speed": 22.0,
      "rpm": 60,
      "engineTemp": 35,
      "fuelConsumption": 0.4,
      "draft": 14.2,
      "thrust": 0,
      "vibration": 0.1,
      "seaTemp": 28.3,
      "heading": 270
    },
    "health": {
      "hullCondition": 88,
      "engineCondition": 91,
      "propellerCondition": 86,
      "rudderCondition": 92,
      "riskScore": 16,
      "anomalyRisk": 12,
      "nextMaintenanceDays": 34,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 13800,
      "currentTEU": 10200,
      "utilization": 73,
      "cargoType": "Electronics & Consumer Goods",
      "terminalAssignment": "NSICT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 5.5,
      "lng": 82.0
    },
    "trail": [
      {
        "lat": 6.0,
        "lng": 93.0
      },
      {
        "lat": 5.5,
        "lng": 82.0
      }
    ],
    "route": [
      {
        "lat": 31.2,
        "lng": 121.5
      },
      {
        "lat": 28.0,
        "lng": 123.0
      },
      {
        "lat": 24.0,
        "lng": 119.5
      },
      {
        "lat": 22.0,
        "lng": 118.0
      },
      {
        "lat": 18.0,
        "lng": 114.0
      },
      {
        "lat": 12.0,
        "lng": 110.0
      },
      {
        "lat": 5.0,
        "lng": 106.0
      },
      {
        "lat": 1.3,
        "lng": 104.3
      },
      {
        "lat": 1.25,
        "lng": 103.8
      },
      {
        "lat": 1.5,
        "lng": 103.0
      },
      {
        "lat": 3.5,
        "lng": 100.0
      },
      {
        "lat": 5.8,
        "lng": 97.5
      },
      {
        "lat": 6.0,
        "lng": 93.0
      },
      {
        "lat": 5.5,
        "lng": 82.0
      },
      {
        "lat": 5.5,
        "lng": 80.0
      },
      {
        "lat": 6.5,
        "lng": 77.0
      },
      {
        "lat": 10.0,
        "lng": 74.5
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v007",
    "name": "HAPAG LLOYD INDIA",
    "imoNumber": "IMO 9741432",
    "mmsi": "211839000",
    "flag": "Germany",
    "flagEmoji": "\ud83c\udde9\ud83c\uddea",
    "vesselType": "container",
    "callSign": "DKRB5",
    "grossTonnage": 112000,
    "deadweightTonnage": 122000,
    "length": 330,
    "beam": 48,
    "yearBuilt": 2017,
    "shipOperator": "Hapag-Lloyd",
    "destination": "JNPT-NSFT",
    "origin": "Rotterdam",
    "eta": "2026-05-29T20:15:00",
    "telemetry": {
      "speed": 19.8,
      "rpm": 72,
      "engineTemp": 76,
      "fuelConsumption": 3.8,
      "draft": 13.5,
      "thrust": 68,
      "vibration": 1.0,
      "seaTemp": 28.2,
      "heading": 146
    },
    "health": {
      "hullCondition": 85,
      "engineCondition": 88,
      "propellerCondition": 87,
      "rudderCondition": 89,
      "riskScore": 18,
      "anomalyRisk": 14,
      "nextMaintenanceDays": 28,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 11200,
      "currentTEU": 9100,
      "utilization": 81,
      "cargoType": "Industrial Equipment",
      "terminalAssignment": "NSFT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 16.0,
      "lng": 41.0
    },
    "trail": [
      {
        "lat": 20.0,
        "lng": 39.0
      },
      {
        "lat": 16.0,
        "lng": 41.0
      }
    ],
    "route": [
      {
        "lat": 51.9,
        "lng": 4.0
      },
      {
        "lat": 53.0,
        "lng": 4.0
      },
      {
        "lat": 50.5,
        "lng": 1.0
      },
      {
        "lat": 49.5,
        "lng": -5.0
      },
      {
        "lat": 46.0,
        "lng": -8.0
      },
      {
        "lat": 39.0,
        "lng": -10.0
      },
      {
        "lat": 35.9,
        "lng": -5.5
      },
      {
        "lat": 36.0,
        "lng": -3.0
      },
      {
        "lat": 37.5,
        "lng": 5.0
      },
      {
        "lat": 37.5,
        "lng": 11.0
      },
      {
        "lat": 36.5,
        "lng": 13.0
      },
      {
        "lat": 35.0,
        "lng": 18.0
      },
      {
        "lat": 33.0,
        "lng": 29.0
      },
      {
        "lat": 31.3,
        "lng": 32.3
      },
      {
        "lat": 30.6,
        "lng": 32.3
      },
      {
        "lat": 29.9,
        "lng": 32.55
      },
      {
        "lat": 28.5,
        "lng": 33.1
      },
      {
        "lat": 27.5,
        "lng": 34.0
      },
      {
        "lat": 26.0,
        "lng": 35.0
      },
      {
        "lat": 20.0,
        "lng": 39.0
      },
      {
        "lat": 16.0,
        "lng": 41.0
      },
      {
        "lat": 12.6,
        "lng": 43.3
      },
      {
        "lat": 12.0,
        "lng": 45.0
      },
      {
        "lat": 13.5,
        "lng": 50.0
      },
      {
        "lat": 15.0,
        "lng": 65.0
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v010",
    "name": "ONE PLEIADES",
    "imoNumber": "IMO 9860241",
    "mmsi": "477891400",
    "flag": "Panama",
    "flagEmoji": "\ud83c\uddf5\ud83c\udde6",
    "vesselType": "container",
    "callSign": "HPRS7",
    "grossTonnage": 98000,
    "deadweightTonnage": 107000,
    "length": 310,
    "beam": 48,
    "yearBuilt": 2022,
    "shipOperator": "Ocean Network Express",
    "destination": "JNPT-NSICT",
    "origin": "Busan",
    "eta": "2026-05-29T17:30:00",
    "telemetry": {
      "speed": 17.4,
      "rpm": 62,
      "engineTemp": 74,
      "fuelConsumption": 3.4,
      "draft": 12.9,
      "thrust": 60,
      "vibration": 0.8,
      "seaTemp": 28.5,
      "heading": 288
    },
    "health": {
      "hullCondition": 96,
      "engineCondition": 98,
      "propellerCondition": 97,
      "rudderCondition": 98,
      "riskScore": 4,
      "anomalyRisk": 3,
      "nextMaintenanceDays": 180,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 10000,
      "currentTEU": 8200,
      "utilization": 82,
      "cargoType": "Automotive & Electronics",
      "terminalAssignment": "NSICT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 5.5,
      "lng": 80.0
    },
    "trail": [
      {
        "lat": 5.5,
        "lng": 82.0
      },
      {
        "lat": 5.5,
        "lng": 80.0
      }
    ],
    "route": [
      {
        "lat": 35.1,
        "lng": 129.0
      },
      {
        "lat": 28.0,
        "lng": 123.0
      },
      {
        "lat": 24.0,
        "lng": 119.5
      },
      {
        "lat": 22.0,
        "lng": 118.0
      },
      {
        "lat": 18.0,
        "lng": 114.0
      },
      {
        "lat": 12.0,
        "lng": 110.0
      },
      {
        "lat": 5.0,
        "lng": 106.0
      },
      {
        "lat": 1.3,
        "lng": 104.3
      },
      {
        "lat": 1.25,
        "lng": 103.8
      },
      {
        "lat": 1.5,
        "lng": 103.0
      },
      {
        "lat": 3.5,
        "lng": 100.0
      },
      {
        "lat": 5.8,
        "lng": 97.5
      },
      {
        "lat": 6.0,
        "lng": 93.0
      },
      {
        "lat": 5.5,
        "lng": 82.0
      },
      {
        "lat": 5.5,
        "lng": 80.0
      },
      {
        "lat": 6.5,
        "lng": 77.0
      },
      {
        "lat": 10.0,
        "lng": 74.5
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 18.95,
        "lng": 72.95
      }
    ]
  },
  {
    "id": "v005",
    "name": "APL GUJARAT",
    "imoNumber": "IMO 9632157",
    "mmsi": "563112200",
    "flag": "Singapore",
    "flagEmoji": "\ud83c\uddf8\ud83c\uddec",
    "vesselType": "container",
    "callSign": "S6HK9",
    "grossTonnage": 78000,
    "deadweightTonnage": 85000,
    "length": 280,
    "beam": 45,
    "yearBuilt": 2014,
    "shipOperator": "APL",
    "destination": "Colombo",
    "origin": "JNPT-GTI",
    "eta": "2026-05-30T06:00:00",
    "telemetry": {
      "speed": 15.6,
      "rpm": 36,
      "engineTemp": 68,
      "fuelConsumption": 2.2,
      "draft": 11.8,
      "thrust": 38,
      "vibration": 0.7,
      "seaTemp": 28.5,
      "heading": 148
    },
    "health": {
      "hullCondition": 72,
      "engineCondition": 76,
      "propellerCondition": 78,
      "rudderCondition": 80,
      "riskScore": 31,
      "anomalyRisk": 28,
      "nextMaintenanceDays": 5,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 8000,
      "currentTEU": 6400,
      "utilization": 80,
      "cargoType": "Textiles & Garments",
      "terminalAssignment": "GTI",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 14.0,
      "lng": 72.0
    },
    "trail": [
      {
        "lat": 18.95,
        "lng": 72.95
      },
      {
        "lat": 14.0,
        "lng": 72.0
      }
    ],
    "route": [
      {
        "lat": 18.95,
        "lng": 72.95
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 10.0,
        "lng": 74.5
      },
      {
        "lat": 6.5,
        "lng": 77.0
      },
      {
        "lat": 6.9,
        "lng": 79.8
      }
    ]
  },
  {
    "id": "v008",
    "name": "MSC CAPE",
    "imoNumber": "IMO 9234567",
    "mmsi": "419002100",
    "flag": "India",
    "flagEmoji": "\ud83c\uddee\ud83c\uddf3",
    "vesselType": "bulk",
    "callSign": "VTJP1",
    "grossTonnage": 85450,
    "deadweightTonnage": 118000,
    "length": 260,
    "beam": 40,
    "yearBuilt": 2012,
    "shipOperator": "MSC",
    "destination": "Cape Town",
    "origin": "JNPT Harbor",
    "eta": "2026-06-15T15:10:00",
    "telemetry": {
      "speed": 14.2,
      "rpm": 80,
      "engineTemp": 88,
      "fuelConsumption": 3.8,
      "draft": 12.2,
      "thrust": 85,
      "vibration": 2.1,
      "seaTemp": 28.4,
      "heading": 315
    },
    "health": {
      "hullCondition": 82,
      "engineCondition": 78,
      "propellerCondition": 81,
      "rudderCondition": 85,
      "riskScore": 24,
      "anomalyRisk": 20,
      "nextMaintenanceDays": 18,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 0,
      "currentTEU": 0,
      "utilization": 90,
      "cargoType": "Coal",
      "terminalAssignment": "Harbor Operations",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": -35.5,
      "lng": 20.0
    },
    "trail": [
      {
        "lat": -34.0,
        "lng": 26.0
      },
      {
        "lat": -35.5,
        "lng": 20.0
      }
    ],
    "route": [
      {
        "lat": 18.95,
        "lng": 72.95
      },
      {
        "lat": 14.0,
        "lng": 72.0
      },
      {
        "lat": 10.0,
        "lng": 65.0
      },
      {
        "lat": -5.0,
        "lng": 60.0
      },
      {
        "lat": -26.0,
        "lng": 45.0
      },
      {
        "lat": -34.0,
        "lng": 26.0
      },
      {
        "lat": -35.5,
        "lng": 20.0
      },
      {
        "lat": -33.9,
        "lng": 18.4
      }
    ]
  },
  {
    "id": "v009",
    "name": "ADANI BULK CARRIER",
    "imoNumber": "IMO 9651234",
    "mmsi": "419881200",
    "flag": "India",
    "flagEmoji": "\ud83c\uddee\ud83c\uddf3",
    "vesselType": "bulk",
    "callSign": "VTAD5",
    "grossTonnage": 42000,
    "deadweightTonnage": 75000,
    "length": 225,
    "beam": 32,
    "yearBuilt": 2015,
    "shipOperator": "Adani Ports & SEZ",
    "destination": "Goa",
    "origin": "JNPT-NSFT",
    "eta": "2026-05-31T22:00:00",
    "telemetry": {
      "speed": 12.4,
      "rpm": 40,
      "engineTemp": 40,
      "fuelConsumption": 0.6,
      "draft": 10.8,
      "thrust": 0,
      "vibration": 0.4,
      "seaTemp": 28.0,
      "heading": 132
    },
    "health": {
      "hullCondition": 76,
      "engineCondition": 80,
      "propellerCondition": 79,
      "rudderCondition": 82,
      "riskScore": 28,
      "anomalyRisk": 24,
      "nextMaintenanceDays": 8,
      "maintenanceRecommendations": []
    },
    "cargo": {
      "teuCapacity": 0,
      "currentTEU": 0,
      "utilization": 68,
      "cargoType": "Iron Ore",
      "terminalAssignment": "NSFT",
      "loadingStatus": "transit"
    },
    "status": "underway",
    "position": {
      "lat": 17.0,
      "lng": 72.0
    },
    "trail": [
      {
        "lat": 18.95,
        "lng": 72.95
      },
      {
        "lat": 17.0,
        "lng": 72.0
      }
    ],
    "route": [
      {
        "lat": 18.95,
        "lng": 72.95
      },
      {
        "lat": 17.0,
        "lng": 72.0
      },
      {
        "lat": 15.4,
        "lng": 73.8
      }
    ]
  }
];
