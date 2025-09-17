import type { Timestamp } from 'firebase/firestore';

// Define GeoPoint type for location data
interface GeoPoint {
  latitude: number;
  longitude: number;
}

// 1. oceanographic_data
export interface OceanographicData {
  parameter_id: string;
  location: GeoPoint;
  date_time: Timestamp;
  temperature: number;
  salinity: number;
  dissolved_oxygen: number;
  pH: number;
  other_parameters: Record<string, any>;
}

// 2. fisheries_data
export interface FisheriesData {
  record_id: string;
  species_name: string;
  common_name: string;
  abundance: number;
  location: GeoPoint;
  date_time: Timestamp;
  life_history_traits: Record<string, any>;
  morphometrics: Record<string, any>;
}

// 3. taxonomy_data
export interface TaxonomyData {
  species_id: string;
  genus: string;
  family: string;
  order: string;
  image_url: string;
  ai_classification_tags: string[];
}

// 4. otolith_data
export interface OtolithData {
  otolith_id: string;
  species_name: string;
  image_url: string;
  shape_features: Record<string, any>;
  ai_predicted_species: string;
}

// 5. molecular_data
export interface MolecularData {
  sequence_id: string;
  species_name: string;
  dna_sequence_file_url: string;
  eDNA_barcode: string;
  match_confidence: number;
}

// 6. users
export type UserRole = 'scientist' | 'policymaker' | 'conservationist' | 'admin';

export interface User {
  user_id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  avatar?: string;
}

// 7. analytics_results
export interface AnalyticsResult {
  analysis_id: string;
  type: 'correlation' | 'prediction' | 'anomaly_detection';
  input_data_refs: any[]; // Array of document references
  results: Record<string, any>;
  created_at: Timestamp;
}

// 8. chat_messages
export interface ChatMessage {
    message_id: string;
    user_id?: string; // Optional for bot messages
    role: 'user' | 'bot';
    message_text: string;
    timestamp: Date | Timestamp;
}
