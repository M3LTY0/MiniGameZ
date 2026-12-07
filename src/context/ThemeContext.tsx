import { createContext, PropsWithChildren, useEffect, useState } from 'react';
import { Appearance, Platform } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getThemePreference, saveThemePreference, ThemePreference } from '@/lib/settings';

type ThemeContextValue = {
  // The user's choice in Settings: "system", "light" or "dark".
  preference: ThemePreference;
  setPreference: (value: ThemePreference) => void;
  // The scheme actually in use after "system" is worked out.
  colorScheme: 'light' | 'dark';
  // The colours for that scheme, e.g. colors.text, colors.background.
  colors: (typeof Colors)['light'] | (typeof Colors)['dark'];
};

// Screens read this with: const { colors } = useContext(ThemeContext);
export const ThemeContext = createContext<ThemeContextValue>({
  preference: 'system',
  setPreference: () => {},
  colorScheme: 'light',
  colors: Colors.light,
});

// Tells native UI (alerts, keyboard, status bar) which scheme to use.
// On web there is no native module, so the context value does the work.
const applyNativeScheme = (value: ThemePreference) => {
  if (Platform.OS === 'web') return;
  Appearance.setColorScheme(value === 'system' ? 'auto' : value);
};

// Wrap the app in this (see src/app/_layout.tsx) so every screen can use the theme.
export function ThemeProvider({ children }: PropsWithChildren) {
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  const systemScheme = useColorScheme();

  // Load the saved choice once when the app starts.
  useEffect(() => {
    getThemePreference().then((saved) => {
      setPreferenceState(saved);
      applyNativeScheme(saved);
    });
  }, []);

  const setPreference = (value: ThemePreference) => {
    setPreferenceState(value);
    applyNativeScheme(value);
    saveThemePreference(value).catch(() => {});
  };

  const colorScheme =
    preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

  return (
    <ThemeContext.Provider
      value={{ preference, setPreference, colorScheme, colors: Colors[colorScheme] }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
