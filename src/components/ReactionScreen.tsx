import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import *as Storage from "../lib/storage"

type Phase = 'idle' | 'waiting' | 'ready' | 'tooEarly' | 'result';
const MIN_DELAY_MS = 1500;
const MAX_DELAY_MS = 4000;

const PHASE_STYLE: Record<Phase, { color: string; title: string; subtitle: string }> = {
  idle: { color: '#2563eb', title: 'Reaction Test', subtitle: 'Tap to start' },
  waiting: { color: '#ef4444', title: 'Wait for green…', subtitle: '' },
  ready: { color: '#22c55e', title: 'TAP!', subtitle: '' },
  tooEarly: { color: '#f59e0b', title: 'Too early!', subtitle: 'Tap to try again' },
  result: { color: '#2563eb', title: '', subtitle: 'Tap to go again' },
};

export default function ReactionScreen() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [lastTime, setLastTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readyAtRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const startRound = () => {
    setPhase('waiting');
    const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);

    timeoutRef.current = setTimeout(() => {
      readyAtRef.current = performance.now();
      setPhase('ready');
    }, delay);
  };

  const handlePress = () => {
    switch (phase) {
      case 'idle':
      case 'tooEarly':
      case 'result':
        startRound();
        break;

      case 'waiting':
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setPhase('tooEarly');
        break;

      case 'ready': {
        const time = Math.round(performance.now() - readyAtRef.current);
        setLastTime(time);
        setBestTime((prev) => (prev === null ? time : Math.min(prev, time)));
        setPhase('result');
        break;
      }
    }
  };

  const { color, title, subtitle } = PHASE_STYLE[phase];

  return (
    <Pressable style={[styles.container, { backgroundColor: color }]} onPressIn={handlePress}>
      <Text style={styles.title}>{phase === 'result' ? `${lastTime} ms` : title}</Text>
      {subtitle !== '' && <Text style={styles.subtitle}>{subtitle}</Text>}
      {bestTime !== null && <Text style={styles.best}>Best: {bestTime} ms</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: 'white',
    fontSize: 18,
    marginTop: 12,
  },

  best: {
    color: 'white',
    fontSize: 16,
    marginTop: 32,
    opacity: 0.8,
  },
});
