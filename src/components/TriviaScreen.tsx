import { ScrollView, StyleSheet, Text } from 'react-native';

export default function TriviaScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Trivia</Text>
            {/* step 2: questions go here */}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,       //fills the screen when short, scrolls when taller
        justifyContent: 'center',
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#3b82f6',  //same blue as the Trivia tile on the games screen
    },
});
