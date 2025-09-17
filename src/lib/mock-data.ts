import { FisheriesData, OceanographicData } from './types';
import { Timestamp } from 'firebase/firestore';

// Mock Oceanographic Data for charts
export const mockOceanographicData: Pick<OceanographicData, 'date_time' | 'temperature' | 'salinity'>[] = [
  { date_time: Timestamp.fromDate(new Date('2023-01-01')), temperature: 15.2, salinity: 34.5 },
  { date_time: Timestamp.fromDate(new Date('2023-02-01')), temperature: 15.4, salinity: 34.6 },
  { date_time: Timestamp.fromDate(new Date('2023-03-01')), temperature: 15.8, salinity: 34.7 },
  { date_time: Timestamp.fromDate(new Date('2023-04-01')), temperature: 16.5, salinity: 34.8 },
  { date_time: Timestamp.fromDate(new Date('2023-05-01')), temperature: 17.2, salinity: 35.0 },
  { date_time: Timestamp.fromDate(new Date('2023-06-01')), temperature: 18.1, salinity: 35.1 },
  { date_time: Timestamp.fromDate(new Date('2023-07-01')), temperature: 19.0, salinity: 35.2 },
  { date_time: Timestamp.fromDate(new Date('2023-08-01')), temperature: 19.5, salinity: 35.3 },
  { date_time: Timestamp.fromDate(new Date('2023-09-01')), temperature: 18.8, salinity: 35.1 },
  { date_time: Timestamp.fromDate(new Date('2023-10-01')), temperature: 17.9, salinity: 34.9 },
  { date_time: Timestamp.fromDate(new Date('2023-11-01')), temperature: 16.8, salinity: 34.7 },
  { date_time: Timestamp.fromDate(new Date('2023-12-01')), temperature: 15.9, salinity: 34.6 },
];

export const mockFisheriesData: Pick<FisheriesData, 'common_name' | 'abundance' | 'species_name'>[] = [
  { species_name: 'Gadus morhua', common_name: 'Atlantic Cod', abundance: 1200 },
  { species_name: 'Salmo salar', common_name: 'Atlantic Salmon', abundance: 850 },
  { species_name: 'Thunnus thynnus', common_name: 'Bluefin Tuna', abundance: 300 },
  { species_name: 'Scomber scombrus', common_name: 'Atlantic Mackerel', abundance: 2500 },
  { species_name: 'Clupea harengus', common_name: 'Atlantic Herring', abundance: 5000 },
  { species_name: 'Pollachius virens', common_name: 'Saithe (Pollock)', abundance: 1500 },
];

export const mockRecentSightings: FisheriesData[] = [
    {
        record_id: 'FS001',
        species_name: 'Gadus morhua',
        common_name: 'Atlantic Cod',
        abundance: 50,
        location: { latitude: 42.3601, longitude: -71.0589 },
        date_time: Timestamp.fromDate(new Date('2024-07-20T10:00:00Z')),
        life_history_traits: {},
        morphometrics: {},
    },
    {
        record_id: 'FS002',
        species_name: 'Scomber scombrus',
        common_name: 'Atlantic Mackerel',
        abundance: 200,
        location: { latitude: 42.401, longitude: -71.0123 },
        date_time: Timestamp.fromDate(new Date('2024-07-20T11:30:00Z')),
        life_history_traits: {},
        morphometrics: {},
    },
    {
        record_id: 'FS003',
        species_name: 'Thunnus thynnus',
        common_name: 'Bluefin Tuna',
        abundance: 5,
        location: { latitude: 42.332, longitude: -70.998 },
        date_time: Timestamp.fromDate(new Date('2024-07-19T15:00:00Z')),
        life_history_traits: {},
        morphometrics: {},
    }
];
