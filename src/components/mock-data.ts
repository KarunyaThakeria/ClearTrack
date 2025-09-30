// Mock data for KMRL ClearTrack prototype
import { convertToTrainsets, kmrlMetrics as actualMetrics } from './kmrl-dataset';

export interface Trainset {
  id: string;
  number: string;
  status: 'operational' | 'maintenance' | 'cleaning' | 'inspection';
  health: 'excellent' | 'good' | 'fair' | 'poor';
  location: string;
  lastMaintenance: string;
  nextMaintenance: string;
  mileage: number;
  brandingHours: number;
  brandingCommitment: number;
  fitnessValid: boolean;
  jobCardStatus: 'cleared' | 'pending' | 'blocked';
  telecomClearance: boolean;
  route: string;
  bay: string;
  priority: number;
}

// Use actual KMRL dataset
export const mockTrainsets: Trainset[] = convertToTrainsets();

// Backup static data if needed
const staticTrainsets: Trainset[] = [
  {
    id: '001',
    number: 'KMRL-001',
    status: 'operational',
    health: 'excellent',
    location: 'Aluva Depot',
    lastMaintenance: '2024-01-15',
    nextMaintenance: '2024-02-15',
    mileage: 45000,
    brandingHours: 280,
    brandingCommitment: 300,
    fitnessValid: true,
    jobCardStatus: 'cleared',
    telecomClearance: true,
    route: 'Blue Line',
    bay: 'A1',
    priority: 1
  },
  {
    id: '002',
    number: 'KMRL-002',
    status: 'maintenance',
    health: 'good',
    location: 'Petta Depot',
    lastMaintenance: '2024-01-10',
    nextMaintenance: '2024-02-10',
    mileage: 42000,
    brandingHours: 250,
    brandingCommitment: 300,
    fitnessValid: true,
    jobCardStatus: 'pending',
    telecomClearance: false,
    route: 'Blue Line',
    bay: 'B2',
    priority: 2
  },
  {
    id: '003',
    number: 'KMRL-003',
    status: 'operational',
    health: 'excellent',
    location: 'Aluva Depot',
    lastMaintenance: '2024-01-20',
    nextMaintenance: '2024-02-20',
    mileage: 38000,
    brandingHours: 320,
    brandingCommitment: 300,
    fitnessValid: true,
    jobCardStatus: 'cleared',
    telecomClearance: true,
    route: 'Blue Line',
    bay: 'A3',
    priority: 3
  },
  {
    id: '004',
    number: 'KMRL-004',
    status: 'cleaning',
    health: 'good',
    location: 'Petta Depot',
    lastMaintenance: '2024-01-05',
    nextMaintenance: '2024-02-05',
    mileage: 41000,
    brandingHours: 180,
    brandingCommitment: 300,
    fitnessValid: false,
    jobCardStatus: 'pending',
    telecomClearance: true,
    route: 'Green Line',
    bay: 'B4',
    priority: 4
  },
  {
    id: '005',
    number: 'KMRL-005',
    status: 'operational',
    health: 'fair',
    location: 'Aluva Depot',
    lastMaintenance: '2024-01-12',
    nextMaintenance: '2024-02-12',
    mileage: 47000,
    brandingHours: 290,
    brandingCommitment: 300,
    fitnessValid: true,
    jobCardStatus: 'cleared',
    telecomClearance: true,
    route: 'Blue Line',
    bay: 'A5',
    priority: 5
  }
];

// Generate remaining trainsets if needed
const extraTrainsets = [];
for (let i = 16; i <= 25; i++) {
  const statuses: ('operational' | 'maintenance' | 'cleaning' | 'inspection')[] = ['operational', 'maintenance', 'cleaning', 'inspection'];
  const healths: ('excellent' | 'good' | 'fair' | 'poor')[] = ['excellent', 'good', 'fair', 'poor'];
  const locations = ['Aluva Depot', 'Petta Depot'];
  const routes = ['Blue Line', 'Green Line'];
  const jobStatuses: ('cleared' | 'pending' | 'blocked')[] = ['cleared', 'pending', 'blocked'];
  
  extraTrainsets.push({
    id: i.toString().padStart(3, '0'),
    number: `T${i.toString().padStart(3, '0')}`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    health: healths[Math.floor(Math.random() * healths.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    lastMaintenance: `2024-01-${Math.floor(Math.random() * 25) + 1}`,
    nextMaintenance: `2024-02-${Math.floor(Math.random() * 25) + 1}`,
    mileage: Math.floor(Math.random() * 20000) + 25000,
    brandingHours: Math.floor(Math.random() * 200) + 150,
    brandingCommitment: 300,
    fitnessValid: Math.random() > 0.3,
    jobCardStatus: jobStatuses[Math.floor(Math.random() * jobStatuses.length)],
    telecomClearance: Math.random() > 0.2,
    route: routes[Math.floor(Math.random() * routes.length)],
    bay: `${Math.random() > 0.5 ? 'A' : 'B'}${i}`,
    priority: i
  });
}

// Add extra trainsets to reach 25 total
mockTrainsets.push(...extraTrainsets);

// Import alerts from KMRL dataset
import { kmrlAlerts } from './kmrl-dataset';

export const mockAlerts = kmrlAlerts;

export const mockBayOccupancy = [
  { bay: 'A1', occupied: true, trainId: 'KMRL-001', occupancyHours: 12 },
  { bay: 'A2', occupied: false, trainId: null, occupancyHours: 0 },
  { bay: 'A3', occupied: true, trainId: 'KMRL-003', occupancyHours: 8 },
  { bay: 'A4', occupied: false, trainId: null, occupancyHours: 0 },
  { bay: 'A5', occupied: true, trainId: 'KMRL-005', occupancyHours: 16 },
  { bay: 'B1', occupied: true, trainId: 'KMRL-002', occupancyHours: 24 },
  { bay: 'B2', occupied: true, trainId: 'KMRL-004', occupancyHours: 6 },
  { bay: 'B3', occupied: false, trainId: null, occupancyHours: 0 },
  { bay: 'B4', occupied: true, trainId: 'KMRL-008', occupancyHours: 18 },
  { bay: 'B5', occupied: false, trainId: null, occupancyHours: 0 }
];

// Use actual KMRL metrics
export const mockMetrics = {
  ...actualMetrics,
  totalTrainsets: 25, // Include extra generated trains
  bayOccupancy: 65
};