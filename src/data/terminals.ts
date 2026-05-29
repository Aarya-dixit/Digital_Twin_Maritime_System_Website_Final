import type { Terminal } from '../types';

export const INITIAL_TERMINALS: Terminal[] = [
  {
    id: 't001',
    name: 'BMCT',
    fullName: 'Bharat Mumbai Container Terminals',
    position: { lat: 18.947, lng: 72.948 },
    polygon: [
      { lat: 18.951, lng: 72.940 },
      { lat: 18.953, lng: 72.945 },
      { lat: 18.945, lng: 72.955 },
      { lat: 18.942, lng: 72.950 },
    ],
    operatingVessels: 2,
    berths: 4,
    occupiedBerths: 2,
    craneUtilization: 78,
    throughput: 12500,
    queueCount: 1,
    status: 'operational',
    color: '#22d3ee', // Cyan
  },
  {
    id: 't002',
    name: 'GTI',
    fullName: 'Gateway Terminals India',
    position: { lat: 18.942, lng: 72.935 },
    polygon: [
      { lat: 18.945, lng: 72.930 },
      { lat: 18.947, lng: 72.935 },
      { lat: 18.940, lng: 72.942 },
      { lat: 18.938, lng: 72.937 },
    ],
    operatingVessels: 1,
    berths: 3,
    occupiedBerths: 1,
    craneUtilization: 62,
    throughput: 8400,
    queueCount: 0,
    status: 'operational',
    color: '#2dd4bf', // Teal
  },
  {
    id: 't003',
    name: 'NSFT',
    fullName: 'Nhava Sheva Freeport Terminal',
    position: { lat: 18.943, lng: 72.945 },
    polygon: [
      { lat: 18.946, lng: 72.943 },
      { lat: 18.948, lng: 72.947 },
      { lat: 18.942, lng: 72.951 },
      { lat: 18.940, lng: 72.947 },
    ],
    operatingVessels: 0,
    berths: 2,
    occupiedBerths: 0,
    craneUtilization: 45,
    throughput: 4200,
    queueCount: 2,
    status: 'limited',
    color: '#fbbf24', // Amber/Yellow
  },
  {
    id: 't004',
    name: 'NSICT',
    fullName: 'Nhava Sheva International Container Terminal',
    position: { lat: 18.940, lng: 72.955 },
    polygon: [
      { lat: 18.942, lng: 72.952 },
      { lat: 18.944, lng: 72.957 },
      { lat: 18.938, lng: 72.962 },
      { lat: 18.936, lng: 72.957 },
    ],
    operatingVessels: 2,
    berths: 3,
    occupiedBerths: 2,
    craneUtilization: 85,
    throughput: 11000,
    queueCount: 1,
    status: 'operational',
    color: '#3b82f6', // Blue
  },
];
