import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  WORDLE: "wordle",
  REACTION: "reaction",
  MEMORY: "memory",
  TRIVIA: "trivia",
} as const;

export interface WordleStats {
  played: number;
  won: number;
}

export interface ReactionStats {
  played: number;
  bestTime: number | null; // null until the first round
  times: number[]; // most recent times, newest last (capped)
}

export interface MemoryStats {
  played: number;
  bestMoves: number | null; // null until the first win
}

export interface TriviaStats {
  played: number;
  bestScore: number;
}

export type GameStats = WordleStats | ReactionStats | MemoryStats | TriviaStats;

export const set = async (key: string, value: GameStats): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

// Deletes the saved stats for one game.
export const clear = async (key: string): Promise<void> => {
  await AsyncStorage.removeItem(key);
};

// Deletes the saved stats for every game.
export const clearAll = async (): Promise<void> => {
  await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
};

export const get = async <T>(key: string): Promise<T | null> => {
  const data = await AsyncStorage.getItem(key);
  if (!data) {
    return null;
  }
  const response = JSON.parse(data) as T;
  return response;
};
