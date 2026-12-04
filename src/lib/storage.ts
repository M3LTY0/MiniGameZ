import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  WORDLE: "wordle",
  REACTION: "reaction",
} as const;

export interface WordleStats {
   played:number;
    won:number;
}

export interface ReactionStats{
   played:number;
    times:number[]

}

export type GameStats = WordleStats | ReactionStats



export const set = async (key: string, value: GameStats): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const get = async<T>(key: string): Promise< T|null> =>{
    const data = await AsyncStorage.getItem(key);
    if(!data){
        return null
    }
    const response = JSON.parse(data) as T
    return response;
    
}
