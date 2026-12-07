import { useCallback, useContext, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ThemeContext } from '@/context/ThemeContext';
import * as Storage from '@/lib/storage';

type AllStats = {
  wordle: Storage.WordleStats | null;
  reaction: Storage.ReactionStats | null;
  memory: Storage.MemoryStats | null;
  trivia: Storage.TriviaStats | null;
};

const EMPTY_STATS: AllStats = { wordle: null, reaction: null, memory: null, trivia: null };

// Average of the saved reaction times, or null if there are none.
const average = (times: number[]) =>
  times.length === 0 ? null : Math.round(times.reduce((sum, t) => sum + t, 0) / times.length);

export default function StatsScreen() {
  const { colors } = useContext(ThemeContext);
  const [stats, setStats] = useState<AllStats>(EMPTY_STATS);

  // Load every game's stats each time the tab is shown, so a game you just
  // played (or a reset made in Settings) shows up straight away.
  useFocusEffect(
    useCallback(() => {
      async function loadStats() {
        try {
          const [wordle, reaction, memory, trivia] = await Promise.all([
            Storage.get<Storage.WordleStats>(Storage.STORAGE_KEYS.WORDLE),
            Storage.get<Storage.ReactionStats>(Storage.STORAGE_KEYS.REACTION),
            Storage.get<Storage.MemoryStats>(Storage.STORAGE_KEYS.MEMORY),
            Storage.get<Storage.TriviaStats>(Storage.STORAGE_KEYS.TRIVIA),
          ]);
          setStats({ wordle, reaction, memory, trivia });
        } catch {
          setStats(EMPTY_STATS);
        }
      }
      loadStats();
    }, [])
  );

  const { wordle, reaction, memory, trivia } = stats;

  // Played count per game, used for the totals and the favourite game.
  const playedCounts = [
    { name: 'Wordle', played: wordle?.played ?? 0 },
    { name: 'Reaction', played: reaction?.played ?? 0 },
    { name: 'Memory', played: memory?.played ?? 0 },
    { name: 'Trivia', played: trivia?.played ?? 0 },
  ];
  const totalPlayed = playedCounts.reduce((sum, g) => sum + g.played, 0);
  const favourite = playedCounts.reduce((best, g) => (g.played > best.played ? g : best));
  // Memory only records finished (won) games, so its played count is its win count.
  const totalWon = (wordle?.won ?? 0) + (memory?.played ?? 0);

  const box = [styles.statBox, { backgroundColor: colors.backgroundElement }];
  const label = { color: colors.textSecondary };
  const value = [styles.value, { color: colors.text }];
  const row = (name: string, text: string) => (
    <View style={styles.row}>
      <Text style={label}>{name}</Text>
      <Text style={[styles.rowValue, { color: colors.text }]}>{text}</Text>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Text style={[styles.heading, { color: colors.text }]}>Your Statistics</Text>

      <View style={box}>
        <Text style={label}>Total Games Played</Text>
        <Text style={value}>{totalPlayed}</Text>
      </View>

      <View style={box}>
        <Text style={label}>Favourite Game</Text>
        <Text style={value}>{favourite.played > 0 ? favourite.name : 'None yet'}</Text>
      </View>

      <View style={box}>
        <Text style={label}>Games Won</Text>
        <Text style={value}>{totalWon}</Text>
      </View>

      <Text style={[styles.subheading, { color: colors.text }]}>By Game</Text>

      <View style={box}>
        <Text style={[styles.gameTitle, { color: colors.text }]}>Wordle</Text>
        {row('Played', String(wordle?.played ?? 0))}
        {row('Won', String(wordle?.won ?? 0))}
        {row(
          'Win rate',
          wordle && wordle.played > 0 ? `${Math.round((wordle.won / wordle.played) * 100)}%` : '–'
        )}
      </View>

      <View style={box}>
        <Text style={[styles.gameTitle, { color: colors.text }]}>Reaction</Text>
        {row('Rounds', String(reaction?.played ?? 0))}
        {row('Best time', reaction?.bestTime != null ? `${reaction.bestTime} ms` : '–')}
        {row('Recent average', reaction && average(reaction.times) !== null ? `${average(reaction.times)} ms` : '–')}
      </View>

      <View style={box}>
        <Text style={[styles.gameTitle, { color: colors.text }]}>Memory</Text>
        {row('Games won', String(memory?.played ?? 0))}
        {row('Fewest moves', memory?.bestMoves != null ? String(memory.bestMoves) : '–')}
      </View>

      <View style={box}>
        <Text style={[styles.gameTitle, { color: colors.text }]}>Trivia</Text>
        {row('Played', String(trivia?.played ?? 0))}
        {row('Best score', trivia && trivia.played > 0 ? String(trivia.bestScore) : '–')}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subheading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 15,
  },
  statBox: {
    padding: 20,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    marginBottom: 15,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  rowValue: {
    fontWeight: 'bold',
  },
});
