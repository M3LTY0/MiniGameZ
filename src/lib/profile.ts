import AsyncStorage from "@react-native-async-storage/async-storage";

// Key used to save the profile on the device.
const PROFILE_KEY = "profile";

export const USERNAME_MAX = 24;
export const BIO_MAX = 60;

export interface Profile {
  username: string;
  favouriteGame: string;
  bio: string;
}

export const DEFAULT_PROFILE: Profile = {
  username: "",
  favouriteGame: "None yet",
  bio: "",
};

// Loads the saved profile, or the default one if nothing is saved yet.
export const getProfile = async (): Promise<Profile> => {
  try {
    const data = await AsyncStorage.getItem(PROFILE_KEY);
    if (!data) {
      return DEFAULT_PROFILE;
    }
    // Spread over the default so older saves missing a field still work.
    return { ...DEFAULT_PROFILE, ...(JSON.parse(data) as Partial<Profile>) };
  } catch {
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = async (profile: Profile): Promise<void> => {
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const clearProfile = async (): Promise<void> => {
  await AsyncStorage.removeItem(PROFILE_KEY);
};

// Turns "Adil Khan" into "AK" for the avatar circle.
export const getInitials = (username: string): string => {
  const words = username.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return "?";
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
};
