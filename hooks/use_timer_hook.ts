import { useEffect, useState, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';

const useTimer = (initialTime: number) => {
  const [seconds, setSeconds] = useState(initialTime);
  const [isActive, setIsActive] = useState(true);
  const startTimeRef = useRef<number>(Date.now());
  const pausedAtRef = useRef<number | null>(null);
  const appStateRef = useRef(AppState.currentState);
  const animationFrameRef = useRef<number | null>(null);

  const calculateTimeLeft = useCallback(() => {
    if (!startTimeRef.current) return initialTime;

    const now = Date.now();
    const elapsed = (pausedAtRef.current || now) - startTimeRef.current;
    return Math.max(0, initialTime - Math.floor(elapsed / 1000));
  }, [initialTime]);

  const updateTimer = useCallback(() => {
    if (!isActive) return;

    const timeLeft = calculateTimeLeft();
    setSeconds(timeLeft);

    if (timeLeft > 0) {
      animationFrameRef.current = requestAnimationFrame(updateTimer);
    }
  }, [isActive, calculateTimeLeft]);

  useEffect(() => {
    if (isActive) {
      animationFrameRef.current = requestAnimationFrame(updateTimer);
    }

    return () => {
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isActive, updateTimer]);

  const handleAppStateChange = useCallback(
    (nextAppState: AppStateStatus) => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // Resuming from background
        if (pausedAtRef.current) {
          const pausedDuration = Date.now() - pausedAtRef.current;
          startTimeRef.current += pausedDuration;
          pausedAtRef.current = null;
        }
        setIsActive(true);
        setSeconds(calculateTimeLeft());
      } else if (nextAppState.match(/inactive|background/)) {
        // Pausing when app goes to background
        pausedAtRef.current = Date.now();
        setIsActive(false);
      }
      appStateRef.current = nextAppState;
    },
    [calculateTimeLeft]
  );

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );
    return () => {
      appStateSubscription.remove();
    };
  }, [handleAppStateChange]);

  const handleResend = useCallback(() => {
    setSeconds(initialTime);
    setIsActive(true);
    startTimeRef.current = Date.now();
    pausedAtRef.current = null;
  }, [initialTime]);

  const pause = useCallback(() => {
    setIsActive(false);
    pausedAtRef.current = Date.now();
  }, []);

  const resume = useCallback(() => {
    if (pausedAtRef.current) {
      const pausedDuration = Date.now() - pausedAtRef.current;
      startTimeRef.current += pausedDuration;
      pausedAtRef.current = null;
    }
    setIsActive(true);
    setSeconds(calculateTimeLeft());
  }, [calculateTimeLeft]);

  return { seconds, isActive, handleResend, pause, resume };
};

export default useTimer;
