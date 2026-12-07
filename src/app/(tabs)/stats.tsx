import { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ThemeContext } from '@/context/ThemeContext';

export default function StatsScreen() {
  const { colors } = useContext(ThemeContext);
  const box = [styles.statBox, { backgroundColor: colors.backgroundElement }];
  const label = { color: colors.textSecondary };
  const value = [styles.value, { color: colors.text }];

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, { color: colors.text }]}>Your Statistics</Text>

      <View style={box}>
        <Text style={label}>Total Games Played</Text>
        <Text style={value}>0</Text>
      </View>

      <View style={box}>
        <Text style={label}>Favourite Game</Text>
        <Text style={value}>None yet</Text>
      </View>

      <View style={box}>
        <Text style={label}>Games Won</Text>
        <Text style={value}>0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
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
});
