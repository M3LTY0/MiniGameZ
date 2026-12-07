import { useContext } from 'react';
import { useLocalSearchParams } from 'expo-router';
import WordleScreen from '../../components/WordleScreen';
import ReactionScreen from '../../components/ReactionScreen';
import MemoryScreen from '../../components/MemoryScreen';
import TriviaScreen from '../../components/TriviaScreen';
import { View, Text } from 'react-native';
import { ThemeContext } from '@/context/ThemeContext';

export default function GameScreen() {
  const { id } = useLocalSearchParams();
  const { colors } = useContext(ThemeContext);

  switch (id) {
    case 'wordle':
      return <WordleScreen />;

    case 'reaction':
      return <ReactionScreen />;

    case 'memory':
      return <MemoryScreen />;

    case 'trivia':
      return <TriviaScreen />;

    default:
      return (
        <View>
          <Text style={{ color: colors.text }}>Game not found</Text>
        </View>
      );
  }
}