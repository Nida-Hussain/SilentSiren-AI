'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface AudioMonitorOptions {
  bufferDurationSeconds?: number;
  onWakePhraseDetected?: (phrase: string) => void;
  threshold?: number;
}

export const useAudioMonitor = (options: AudioMonitorOptions = {}) => {
  const {
    bufferDurationSeconds = 15,
    onWakePhraseDetected,
    threshold = 0.5,
  } = options;

  const [isMonitoring, setIsMonitoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const rollingBufferRef = useRef<Blob[]>([]);

  const startMonitoring = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      
      // Noise suppression / High-pass filter
      const biquadFilter = audioContext.createBiquadFilter();
      biquadFilter.type = "highpass";
      biquadFilter.frequency.setValueAtTime(100, audioContext.currentTime);

      source.connect(biquadFilter);
      biquadFilter.connect(analyser);

      // MediaRecorder for rolling buffer
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          rollingBufferRef.current.push(event.data);
          // Maintain ~15 seconds (assuming 1s chunks)
          if (rollingBufferRef.current.length > bufferDurationSeconds) {
            rollingBufferRef.current.shift();
          }
        }
      };

      // Start recording in 1-second slices
      mediaRecorder.start(1000);

      // Simple Amplitude-based detection (Infrastructure for Speech-to-Text)
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const checkAudio = () => {
        if (!isMonitoring) return;
        analyser.getByteTimeDomainData(dataArray);
        
        // Basic volume detection as a placeholder for wake-phrase trigger
        let max = 0;
        for (let i = 0; i < bufferLength; i++) {
          const val = Math.abs(dataArray[i] - 128) / 128;
          if (val > max) max = val;
        }

        if (max > threshold) {
          // In a real production app, we would pipe this to a local STT model 
          // like Porcupine or a lightweight Vosk model.
          // For now, we simulate detection for the UI workflow.
          console.log('Voice activity detected above threshold:', max);
        }

        requestAnimationFrame(checkAudio);
      };

      setIsMonitoring(true);
      checkAudio();
    } catch (err: any) {
      setError(err.message || 'Failed to access microphone');
      console.error('Audio Monitor Error:', err);
    }
  }, [bufferDurationSeconds, threshold, isMonitoring]);

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const getRecentBuffer = useCallback(async (): Promise<Blob | null> => {
    if (rollingBufferRef.current.length === 0) return null;
    return new Blob(rollingBufferRef.current, { type: 'audio/webm' });
  }, []);

  useEffect(() => {
    return () => stopMonitoring();
  }, [stopMonitoring]);

  return {
    isMonitoring,
    error,
    startMonitoring,
    stopMonitoring,
    getRecentBuffer
  };
};
