import { useCallback, useContext, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ThemeContext } from '@/context/ThemeContext';
import {
  BIO_MAX,
  DEFAULT_PROFILE,
  Profile,
  USERNAME_MAX,
  clearProfile,
  getInitials,
  getProfile,
  saveProfile,
} from '../../../lib/profile';

// Same games as the Games tab, plus an option for no favourite.
const GAME_OPTIONS = ['None yet', 'Wordle', 'Memory Game', 'Reaction Game', 'Trivia'];

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const { colors } = useContext(ThemeContext);

  // Load the saved profile each time the screen is shown, so a reset made
  // in Settings shows up straight away when coming back.
  useFocusEffect(
    useCallback(() => {
      getProfile().then((saved) => {
        setProfile(saved);
        setLoading(false);
      });
    }, [])
  );

  // Updates one field and clears any old message.
  const updateField = (field: keyof Profile, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setMessage('');
    setError('');
  };

  const handleSave = async () => {
    const username = profile.username.trim();

    if (username.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    setSaving(true);
    try {
      const cleaned = { ...profile, username, bio: profile.bio.trim() };
      await saveProfile(cleaned);
      setProfile(cleaned);
      setMessage('Profile saved!');
    } catch {
      setError('Could not save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    Alert.alert('Reset profile?', 'This clears your username, favourite game and bio.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await clearProfile();
          setProfile(DEFAULT_PROFILE);
          setMessage('Profile reset.');
          setError('');
        },
      },
    ]);
  };

  const inputColors = {
    backgroundColor: colors.background,
    borderColor: colors.border,
    color: colors.text,
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(profile.username)}</Text>
          </View>
          <Text style={[styles.username, { color: colors.text }]}>{profile.username.trim() || 'New player'}</Text>
          <Text style={[styles.subText, { color: colors.textSecondary }]}>Favourite game: {profile.favouriteGame}</Text>
          {profile.bio.trim() !== '' && <Text style={[styles.bioText, { color: colors.textSecondary }]}>{profile.bio}</Text>}
        </View>

        <View
          style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
        >
          <Text style={[styles.label, { color: colors.text }]}>Username</Text>
          <TextInput
            style={[styles.input, inputColors]}
            placeholderTextColor={colors.textSecondary}
            value={profile.username}
            onChangeText={(text) => updateField('username', text)}
            placeholder="Choose a username"
            maxLength={USERNAME_MAX}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
          />

          <Text style={[styles.label, { color: colors.text }]}>Favourite game</Text>
          <View style={styles.chipRow}>
            {GAME_OPTIONS.map((game) => {
              const selected = profile.favouriteGame === game;
              return (
                <Pressable
                  key={game}
                  style={[styles.chip, { borderColor: colors.border }, selected && styles.chipSelected]}
                  onPress={() => updateField('favouriteGame', game)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text
                    style={[styles.chipText, { color: colors.text }, selected && styles.chipTextSelected]}
                  >{game}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.label, { color: colors.text }]}>About you (optional)</Text>
          <TextInput
            style={[styles.input, inputColors]}
            placeholderTextColor={colors.textSecondary}
            value={profile.bio}
            onChangeText={(text) => updateField('bio', text)}
            placeholder="A short line"
            maxLength={BIO_MAX}
            returnKeyType="done"
          />
          <Text style={[styles.counter, { color: colors.textSecondary }]}>
            {profile.bio.length}/{BIO_MAX}
          </Text>

          {error !== '' && <Text style={styles.error}>{error}</Text>}
          {message !== '' && <Text style={styles.success}>{message}</Text>}

          <Pressable
            style={[styles.button, saving && styles.buttonDisabled]}
            onPress={handleSave}
            disabled={saving}
          >
            <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save profile'}</Text>
          </Pressable>
        </View>

        <Pressable style={styles.secondaryButton} onPress={() => router.push('/profile/settings')}>
          <Text style={styles.secondaryButtonText}>Settings</Text>
        </Pressable>

        <Pressable style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetText}>Reset profile</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    marginVertical: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subText: {
    fontSize: 15,
    color: '#4b5563',
  },
  bioText: {
    fontSize: 15,
    color: '#4b5563',
    fontStyle: 'italic',
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 14,
    marginBottom: 8,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  counter: {
    alignSelf: 'flex-end',
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  chipText: {
    fontSize: 14,
    color: '#374151',
  },
  chipTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  error: {
    color: '#dc2626',
    marginTop: 12,
    textAlign: 'center',
  },
  success: {
    color: '#15803d',
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  secondaryButtonText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  resetText: {
    color: '#dc2626',
    fontSize: 15,
  },
});
