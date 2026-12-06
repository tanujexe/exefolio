import { useState, useCallback } from 'react';
import confetti from 'canvas-confetti';

export function useCopyToClipboard() {
  const [copiedText, setCopiedText] = useState(null);

  const copy = useCallback(async (text, options = {}) => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard not supported');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);

      if (options.triggerConfetti) {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#38BDF8', '#818CF8', '#34D399', '#F472B6']
        });
      }

      setTimeout(() => {
        setCopiedText(null);
      }, options.duration || 2200);

      return true;
    } catch (error) {
      console.warn('Copy failed', error);
      setCopiedText(null);
      return false;
    }
  }, []);

  return { copiedText, copy };
}
