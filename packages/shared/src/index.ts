export type ThreatLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface EmergencyStatus {
  confidence: number;
  threatLevel: ThreatLevel;
  reasoning: string;
  dispatchRecommended: boolean;
}

export interface AudioMetadata {
  timestamp: number;
  location?: {
    lat: number;
    lng: number;
  };
  deviceId: string;
}

export interface EmergencyAlert extends EmergencyStatus {
  id: string;
  metadata: AudioMetadata;
  audioUrl?: string;
}
