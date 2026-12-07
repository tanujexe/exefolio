import { useState, useEffect } from 'react';
import { ref, onValue, runTransaction } from 'firebase/database';
import { db, isFirebaseConfigured } from '../lib/firebase';

/**
 * useRealtimeCounter
 * Subscribes to a Firebase Realtime Database integer counter and optionally
 * increments it once per browser session via an atomic transaction.
 */
export function useRealtimeCounter(path, { increment = true } = {}) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !db || !path) return;

    const counterRef = ref(db, path);
    const unsubscribe = onValue(
      counterRef,
      (snapshot) => {
        const val = snapshot.val();
        setCount(typeof val === 'number' ? val : 0);
      },
      () => {
        // Ignore read errors gracefully if rules aren't configured yet
      }
    );

    if (increment) {
      const storageKey = `rtdb_counted:${path}`;
      let alreadyCounted = false;
      try {
        alreadyCounted = sessionStorage.getItem(storageKey) === '1';
      } catch {
        alreadyCounted = false;
      }

      if (!alreadyCounted) {
        try {
          sessionStorage.setItem(storageKey, '1');
        } catch {
          // Ignore storage restrictions
        }

        runTransaction(counterRef, (current) => (current || 0) + 1).catch(() => {
          // Reset flag if transaction fails so it can retry next visit
          try {
            sessionStorage.removeItem(storageKey);
          } catch {
            // Ignore
          }
        });
      }
    }

    return () => unsubscribe();
  }, [path, increment]);

  return count;
}
