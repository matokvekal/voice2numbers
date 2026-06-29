import { useState, useEffect, useRef } from 'react';
import './VoiceIndicator.css';

export function VoiceIndicator() {
  const [level, setLevel] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const initMicrophone = async () => {
      try {
        // Get microphone access
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          }
        });
        micStreamRef.current = stream;

        // Create audio context
        const AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
        const audioContext = new AudioContext();
        audioContextRef.current = audioContext;

        // Create analyser
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.85;
        source.connect(analyser);
        analyserRef.current = analyser;

        setIsActive(true);
        updateLevel();
      } catch (error) {
        console.error('Microphone access denied:', error);
        setIsActive(false);
      }
    };

    initMicrophone();

    return () => {
      // Cleanup
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const updateLevel = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    // Calculate RMS (Root Mean Square) for better representation
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i] * dataArray[i];
    }
    const rms = Math.sqrt(sum / dataArray.length);
    const normalized = Math.min(100, (rms / 25) * 100); // Scale to 0-100

    setLevel(Math.round(normalized));
    animationRef.current = requestAnimationFrame(updateLevel);
  };

  if (!isActive) {
    return (
      <div className="voice-indicator error">
        <div className="indicator-dot" />
        <span>Microphone not accessible</span>
      </div>
    );
  }

  const isDetectingVoice = level > 15;

  return (
    <div className={`voice-indicator ${isDetectingVoice ? 'active' : ''}`}>
      <div className={`indicator-dot ${isDetectingVoice ? 'listening' : ''}`} />
      <span className="indicator-text">
        {isDetectingVoice ? '🎤 Voice detected!' : 'Ready to listen'}
      </span>
      <div className="voice-meter">
        <div
          className="voice-meter-fill"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
