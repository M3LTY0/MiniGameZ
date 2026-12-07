import { useContext, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import questions from '../data/triviaQuestions';
import * as Storage from '../lib/storage';
import { ThemeContext } from '../context/ThemeContext';

// mix up all the questions and take the first 10
function getTenQuestions() {
    const mixed = [...questions].sort(() => Math.random() - 0.5);
    return mixed.slice(0, 10);
}

export default function TriviaScreen() {
    const { colors } = useContext(ThemeContext);
    const [gameQuestions, setGameQuestions] = useState(getTenQuestions);
    const [number, setNumber] = useState(0);
    const [score, setScore] = useState(0);
    const [picked, setPicked] = useState('');
    const [gameOver, setGameOver] = useState(false);
    const [bestScore, setBestScore] = useState(0);
    const [played, setPlayed] = useState(0);
    const [newBest, setNewBest] = useState(false);

    const current = gameQuestions[number];

    //load the saved best score when the screen opens
    useEffect(() => {
        async function loadStats() {
            const saved = await Storage.get<Storage.TriviaStats>(Storage.STORAGE_KEYS.TRIVIA);
            if (saved) {
                setBestScore(saved.bestScore);
                setPlayed(saved.played);
            }
        }
        loadStats();
    }, []);

    function saveStats() {
        let newBestScore = bestScore;

        if (score > bestScore) {
            newBestScore = score;
            setNewBest(true);
        }

        setBestScore(newBestScore);
        setPlayed(played + 1);

        Storage.set(Storage.STORAGE_KEYS.TRIVIA, {
            played: played + 1,
            bestScore: newBestScore,
        });
    }

    function pickAnswer(answer: string) {
        // only let them pick once
        if (picked !== '') {
            return;
        }

        setPicked(answer);

        if (answer === current.correct) {
            setScore(score + 1);
        }
    }

    function nextQuestion() {
        if (number === 9) {
            setGameOver(true);
            saveStats();
        } else {
            setNumber(number + 1);
            setPicked('');
        }
    }

    function playAgain() {
        setGameQuestions(getTenQuestions());
        setNumber(0);
        setScore(0);
        setPicked('');
        setGameOver(false);
        setNewBest(false);
    }

    function getButtonColor(answer: string) {
        if (picked === '') {
            return '#3b82f6'; // blue before they pick
        }
        if (answer === current.correct) {
            return '#22c55e'; // green for the right answer
        }
        if (answer === picked) {
            return '#ef4444'; // red if they picked this wrong one
        }
        return '#9ca3af'; // grey for the rest
    }

    if (gameOver) {
        return (
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Game Over</Text>
                <Text style={[styles.question, { color: colors.text }]}>You got {score} out of 10</Text>

                {newBest && <Text style={styles.newBest}>New best score!</Text>}
                <Text style={[styles.info, { color: colors.text }]}>Best score: {bestScore} / 10</Text>

                <Pressable style={styles.nextButton} onPress={playAgain}>
                    <Text style={styles.buttonText}>Play again</Text>
                </Pressable>

                <Text style={styles.credit}>Questions from Open Trivia DB (CC BY-SA 4.0)</Text>
            </ScrollView>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={[styles.info, { color: colors.text }]}>Question {number + 1} / 10</Text>
            <Text style={[styles.info, { color: colors.text }]}>Score: {score}   Best: {bestScore}</Text>

            <Text style={[styles.question, { color: colors.text }]}>{current.question}</Text>

            {current.answers.map((answer) => (
                <Pressable
                    key={answer}
                    style={[styles.answerButton, { backgroundColor: getButtonColor(answer) }]}
                    onPress={() => pickAnswer(answer)}>
                    <Text style={styles.buttonText}>{answer}</Text>
                </Pressable>
            ))}

            {picked !== '' && (
                <Pressable style={styles.nextButton} onPress={nextQuestion}>
                    <Text style={styles.buttonText}>
                        {number === 9 ? 'See score' : 'Next'}
                    </Text>
                </Pressable>
            )}

            <Text style={styles.credit}>Questions from Open Trivia DB (CC BY-SA 4.0)</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 16,
        gap: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#3b82f6',
    },
    info: {
        fontSize: 16,
        textAlign: 'center',
    },
    question: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 12,
    },
    answerButton: {
        padding: 16,
        borderRadius: 10,
    },
    nextButton: {
        alignSelf: 'center',
        backgroundColor: '#a855f7',
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 10,
        marginTop: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    newBest: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#a855f7',
    },
    credit: {
        marginTop: 24,
        fontSize: 12,
        textAlign: 'center',
        color: '#9ca3af',
    },
});
