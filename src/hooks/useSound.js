import { useRef, useEffect, useCallback } from 'react';

/**
 * useSound hook for zero-latency UI sound effects via Web Audio API.
 * Identical architecture to Yug Gupta's portfolio (https://www.yuggupta.com/):
 * Pre-decodes audio buffers into memory with AudioContext and plays on demand.
 */
export function useSound(url = '/audio/ui-sounds/click.wav') {
  const audioContextRef = useRef(null);
  const audioBufferRef = useRef(null);

  useEffect(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP error ${res.status}`);
          return res.arrayBuffer();
        })
        .then((buffer) => ctx.decodeAudioData(buffer))
        .then((decoded) => {
          audioBufferRef.current = decoded;
        })
        .catch((err) => {
          console.warn(`Failed to preload audio from ${url}:`, err);
        });
    } catch (e) {
      console.warn('AudioContext initialization failed:', e);
    }

    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, [url]);

  const play = useCallback(
    (volume = 0.5) => {
      try {
        if (audioContextRef.current) {
          if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume();
          }
          if (audioBufferRef.current) {
            const source = audioContextRef.current.createBufferSource();
            const gain = audioContextRef.current.createGain();
            source.buffer = audioBufferRef.current;
            gain.gain.value = volume;
            source.connect(gain);
            gain.connect(audioContextRef.current.destination);
            source.start(0);
            return;
          }
        }
      } catch {
        // Fallback below
      }

      // Fallback via standard HTMLAudioElement
      try {
        const audio = new Audio(url);
        audio.volume = volume;
        audio.play().catch(() => {});
      } catch {}
    },
    [url]
  );

  return play;
}
