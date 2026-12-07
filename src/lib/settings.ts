import AsyncStorage from "@react-native-async-storage/async-storage";

// Key used to save the chosen theme on the device.
const THEME_KEY = "themePreference";

// "system" follows the phone's light/dark setting.
export type ThemePreference = "system" | "light" | "dark";

export const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const isThemePreference = (value: unknown): value is ThemePreference =>
  value === "system" || value === "light" || value === "dark";

// Loads the saved theme, or "system" if nothing valid is saved yet.
export const getThemePreference = async (): Promise<ThemePreference> => {
  try {
    const saved = await AsyncStorage.getItem(THEME_KEY);
    return isThemePreference(saved) ? saved : "system";
  } catch {
    return "system";
  }
};

export const saveThemePreference = async (value: ThemePreference): Promise<void> => {
  await AsyncStorage.setItem(THEME_KEY, value);
};
