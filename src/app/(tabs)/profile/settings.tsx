import { useContext, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';

import { ThemeContext } from '@/context/ThemeContext';
import { THEME_OPTIONS } from '@/lib/settings';
import { clearProfile } from '@/lib/profile';
import * as Storage from '@/lib/storage';

const OPEN_TRIVIA_URL = 'https://opentdb.com';

// One row per game whose stats can be reset.
const GAME_STATS = [
  { key: Storage.STORAGE_KEYS.WORDLE, name: 'Wordle' },
  { key: Storage.STORAGE_KEYS.MEMORY, name: 'Memory Game' },
  { key: Storage.STORAGE_KEYS.REACTION, name: 'Reaction Game' },
  { key: Storage.STORAGE_KEYS.TRIVIA, name: 'Trivia' },
];

// Asks before deleting anything. Alert.alert does nothing on web, so use confirm there.
function confirmReset(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Reset', style: 'destructive', onPress: onConfirm },
  ]);
}

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useContext(ThemeContext);
  const [message, setMessage] = useState('');

  const version = Constants.expoConfig?.version ?? '1.0.0';

  // Runs a reset and shows whether it worked.
  const runReset = async (action: () => Promise<void>, done: string) => {
    try {
      await action();
      setMessage(done);
    } catch {
      setMessage('Something went wrong. Please try again.');
    }
  };

  const resetGame = (key: string, name: string) =>
    confirmReset(`Reset ${name} stats?`, 'Your games played and best score will be cleared.', () =>
      runReset(() => Storage.clear(key), `${name} stats reset.`)
    );

  const resetProfile = () =>
    confirmReset('Reset profile?', 'This clears your username, favourite game and bio.', () =>
      runReset(clearProfile, 'Profile reset.')
    );

  const resetEverything = () =>
    confirmReset(
      'Reset all data?',
      'This clears your profile and the stats for every game. It cannot be undone.',
      () =>
        runReset(async () => {
          await Promise.all([Storage.clearAll(), clearProfile()]);
        }, 'All data reset.')
    );

  const card = [styles.card, { backgroundColor: colors.backgroundElement }];
  const divider = { borderTopColor: colors.border };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      {/* Appearance */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APPEARANCE</Text>
      <View style={card}>
        <Text style={[styles.label, { color: colors.text }]}>Theme</Text>
        <View style={[styles.segmented, { backgroundColor: colors.backgroundSelected }]}>
          {THEME_OPTIONS.map((option) => {
            const selected = preference === option.value;
            return (
              <Pressable
                key={option.value}
                style={[styles.segment, selected && { backgroundColor: colors.tint }]}
                onPress={() => setPreference(option.value)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: selected ? '#ffffff' : colors.text },
                    selected && styles.segmentTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          System matches your phone&apos;s light or dark mode.
        </Text>
      </View>

      {/* Data */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>DATA</Text>
      <View style={card}>
        {GAME_STATS.map((game, index) => (
          <Pressable
            key={game.key}
            style={({ pressed }) => [
              styles.row,
              index > 0 && [styles.rowDivider, divider],
              pressed && styles.pressed,
            ]}
            onPress={() => resetGame(game.key, game.name)}
          >
            <Text style={[styles.rowText, { color: colors.text }]}>Reset {game.name} stats</Text>
          </Pressable>
        ))}
        <Pressable
          style={({ pressed }) => [styles.row, styles.rowDivider, divider, pressed && styles.pressed]}
          onPress={resetProfile}
        >
          <Text style={[styles.rowText, { color: colors.text }]}>Reset profile</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.row, styles.rowDivider, divider, pressed && styles.pressed]}
          onPress={resetEverything}
        >
          <Text style={[styles.rowText, styles.dangerText, { color: colors.danger }]}>
            Reset all data
          </Text>
        </Pressable>
      </View>
      {message !== '' && (
        <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      )}

      {/* About */}
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>ABOUT</Text>
      <View style={card}>
        <View style={styles.row}>
          <Text style={[styles.rowText, { color: colors.text }]}>Version</Text>
          <Text style={[styles.rowValue, { color: colors.textSecondary }]}>{version}</Text>
        </View>
        <View style={[styles.row, styles.rowDivider, divider]}>
          <Text style={[styles.aboutText, { color: colors.text }]}>
            MiniGameZ is a collection of quick games: Wordle, Memory, Reaction and Trivia. Your
            stats are saved on this device only.
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.row, styles.rowDivider, divider, pressed && styles.pressed]}
          onPress={() => WebBrowser.openBrowserAsync(OPEN_TRIVIA_URL)}
          accessibilityRole="link"
        >
          <Text style={[styles.rowText, { color: colors.text }]}>Trivia questions</Text>
          <Text style={[styles.rowValue, { color: colors.tint }]}>Open Trivia DB</Text>
        </Pressable>
        <View style={[styles.row, styles.rowDivider, divider]}>
          <Text style={[styles.hint, styles.noMargin, { color: colors.textSecondary }]}>
            Trivia questions are licensed under CC BY-SA 4.0.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 10,
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: 10,
    padding: 3,
  },
  segment: {
    flex: 1,
    minHeight: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 15,
  },
  segmentTextSelected: {
    fontWeight: '600',
  },
  hint: {
    fontSize: 13,
    marginTop: 8,
    marginBottom: 12,
  },
  noMargin: {
    marginTop: 0,
    marginBottom: 0,
  },
  row: {
    minHeight: 48,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  pressed: {
    opacity: 0.6,
  },
  rowText: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 16,
  },
  dangerText: {
    fontWeight: '600',
  },
  aboutText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
});
