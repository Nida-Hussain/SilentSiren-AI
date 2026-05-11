'use client';

import React, { useState } from 'react';
import { useAudioMonitor } from '@/hooks/useAudioMonitor';
import { Mic, MicOff, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { analyzeAudio, dispatchAlert } from '@/lib/api';
import { EmergencyStatus } from '@silentsiren/shared';
import { EmergencyCountdown } from './EmergencyCountdown';

interface ExtendedEmergencyStatus extends EmergencyStatus {
  communityValidated?: boolean;
  clusterSize?: number;
}

export const AudioMonitor: React.FC = () => {
  // ...
  const [analysisResult, setAnalysisResult] = useState<ExtendedEmergencyStatus | null>(null);

  // ...
  {analysisResult && (
    <div className={`p-4 rounded-xl border ${
      analysisResult.threatLevel === 'HIGH' 
        ? 'bg-red-900/20 border-red-500/50' 
        : 'bg-slate-800/50 border-slate-700'
    }`}>
      {analysisResult.communityValidated && (
        <div className="flex items-center gap-2 mb-2 px-2 py-1 rounded bg-green-500/20 text-green-400 text-[10px] font-bold border border-green-500/30">
          <ShieldCheck size={12} />
          COMMUNITY VERIFIED: {analysisResult.clusterSize} NEARBY INCIDENTS
        </div>
      )}
      {/* ... rest of result UI ... */}
