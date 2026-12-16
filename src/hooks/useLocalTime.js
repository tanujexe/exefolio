import { useState, useEffect } from 'react';

const INDIA_OFFSET_MINUTES = 330; // IST is UTC+5:30

function formatTimeDifference(visitorOffsetMinutes) {
  const diff = visitorOffsetMinutes - INDIA_OFFSET_MINUTES;
  if (diff === 0) return 'same time';

  const abs = Math.abs(diff);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (mins > 0) parts.push(`${mins}m`);
  const direction = diff > 0 ? 'ahead' : 'behind';
  return `${parts.join(' ')} ${direction} of IST`;
}

export function useLocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      // Format for IST (Asia/Kolkata)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    }

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

export function useVisitorTimeDiff() {
  const [state, setState] = useState({
    visitorTime: '',
    indiaTime: '',
    diffLabel: '',
  });

  useEffect(() => {
    function update() {
      const now = new Date();
      const visitorTime = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      const indiaTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);

      const visitorOffsetMinutes = -now.getTimezoneOffset();
      const diffLabel = formatTimeDifference(visitorOffsetMinutes);

      setState({ visitorTime, indiaTime, diffLabel });
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return state;
}
