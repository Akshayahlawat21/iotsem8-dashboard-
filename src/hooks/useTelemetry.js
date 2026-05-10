import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchSensorData } from '../services/api';
import { getNextSample, generateHistory } from '../utils/simulator';

const USE_MOCK = false; // Disabled! Now strictly uses real Blynk data
const POLL_INTERVAL = 3000; // 3 seconds

export default function useTelemetry() {
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const retryCount = useRef(0);
  const maxRetries = 3;

  // Initialize history
  useEffect(() => {
    if (USE_MOCK) {
      const initialHistory = generateHistory(5, 3);
      setHistory(initialHistory);
      setCurrent(initialHistory[initialHistory.length - 1]);
    } else {
      setHistory([]);
      // Wait for first real ping to set current
    }
    setIsLoading(false);
    setLastUpdated(new Date());
  }, []);

  const fetchData = useCallback(async () => {
    if (USE_MOCK) {
      const sample = getNextSample();
      setCurrent(sample);
      setHistory((prev) => {
        const next = [...prev, sample];
        // Keep last 200 points (~10 min at 3s intervals)
        return next.length > 200 ? next.slice(-200) : next;
      });
      setIsOnline(true);
      setLastUpdated(new Date());
      setError(null);
      retryCount.current = 0;
      return;
    }

    // Real API mode
    const result = await fetchSensorData();
    if (result.success) {
      const sample = { ...result.data, timestamp: Date.now() };
      setCurrent(sample);
      setHistory((prev) => {
        const next = [...prev, sample];
        return next.length > 200 ? next.slice(-200) : next;
      });
      setIsOnline(true);
      setLastUpdated(new Date());
      setError(null);
      retryCount.current = 0;
    } else {
      retryCount.current += 1;
      if (retryCount.current >= maxRetries) {
        setIsOnline(false);
        setError(result.error);
      }
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  return { current, history, isOnline, isLoading, error, lastUpdated };
}
