import { useLocalSearchParams } from 'expo-router';
import WordleScreen from '../../components/WordleScreen';
import ReactionScreen from '../../components/ReactionScreen';
import MemoryScreen from '../../components/MemoryScreen';
import { View, Text } from 'react-native';

export default function GameScreen() {
  const { id } = useLocalSearchParams();

  switch (id) {
    case 'wordle':
      return <WordleScreen />;

    case 'reaction':
      return <ReactionScreen />;

    case 'memory':
      return <MemoryScreen />;

    default:
      return (
        <View>
          <Text>Game not found</Text>
        </View>
      );
  }
}