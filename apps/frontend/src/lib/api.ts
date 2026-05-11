import { EmergencyStatus } from '@silentsiren/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const analyzeAudio = async (audioBlob: Blob): Promise<EmergencyStatus> => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'emergency_buffer.webm');

  const response = await fetch(`${API_URL}/api/analysis/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to analyze audio');
  }

export const dispatchAlert = async (details: {
  threatLevel: string;
  reasoning: string;
  location?: { lat: number; lng: number };
}) => {
  const response = await fetch(`${API_URL}/api/dispatch/alert`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  });

  if (!response.ok) {
    throw new Error('Failed to dispatch alerts');
  }

  return response.json();
};
