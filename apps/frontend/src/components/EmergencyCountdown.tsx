'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';

interface EmergencyCountdownProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  threatLevel: string;
}

export const EmergencyCountdown: React.FC<EmergencyCountdownProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  threatLevel
}) => {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    if (!isOpen) {
      setTimeLeft(10);
      return;
    }

    if (timeLeft === 0) {
      onConfirm();
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [isOpen, timeLeft, onConfirm]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/90 backdrop-blur-2xl p-6"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-slate-900 border border-red-500/50 rounded-[2.5rem] p-10 max-w-md w-full text-center shadow-[0_0_100px_rgba(239,68,68,0.3)]"
          >
            <div className="flex justify-center mb-6">
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 bg-red-600 rounded-full blur-xl"
                />
                <ShieldAlert size={64} className="relative text-red-500" />
              </div>
            </div>

            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">EMERGENCY DETECTED</h2>
            <p className="text-red-400 font-medium mb-8">Threat Level: {threatLevel}</p>

            <div className="relative h-48 w-48 mx-auto mb-10 flex items-center justify-center">
              <svg className="absolute inset-0 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-800"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="553"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: 553 - (553 * timeLeft) / 10 }}
                  className="text-red-600"
                />
              </svg>
              <span className="text-6xl font-black text-white">{timeLeft}</span>
            </div>

            <div className="space-y-4">
              <p className="text-slate-400 text-sm mb-6">
                Dispatching alerts to trusted contacts in {timeLeft} seconds unless cancelled.
              </p>
              
              <button
                onClick={onCancel}
                className="w-full py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center gap-2 transition-all border border-slate-700"
              >
                <ShieldCheck size={20} className="text-green-500" />
                I AM SAFE (CANCEL)
              </button>
              
              <button
                onClick={onConfirm}
                className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-black shadow-lg shadow-red-900/40"
              >
                DISPATCH NOW
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
