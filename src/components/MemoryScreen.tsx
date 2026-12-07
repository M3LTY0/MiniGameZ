import { useContext, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Storage from '../lib/storage';
import { ThemeContext } from '../context/ThemeContext';

type Card = { id: number; face: string; flipped: boolean; matched: boolean };
const CARD_FACES = ['1', '2', '3', '4', '5', '6', '7', '8'];

function makeDeck(): Card[] {
    const pairs = [...CARD_FACES, ...CARD_FACES];
    for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    return pairs.map((face, id) => ({ id, face, flipped: false, matched: false }));
}

export default function MemoryScreen() {
    const { colors } = useContext(ThemeContext);
    const [cards, setCards] = useState(makeDeck);
    const [selected, setSelected] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [stats, setStats] = useState<Storage.MemoryStats>({ played: 0, bestMoves: null });
    const [newBest, setNewBest] = useState(false);
    const flipBackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    //derived from cards, so it can never get out of sync
    const won = cards.every((c) => c.matched);

    //load saved stats when the screen opens
    useEffect(() => {
        Storage.get<Storage.MemoryStats>(Storage.STORAGE_KEYS.MEMORY)
            .then((saved) => {
                if (saved) setStats(saved);
            })
            .catch(() => {}); //no saved stats is fine, keep the defaults
    }, []);

    //save stats once each time a game is won
    useEffect(() => {
        if (!won) return;

        const isBest = stats.bestMoves === null || moves < stats.bestMoves;
        const next: Storage.MemoryStats = {
            played: stats.played + 1,
            bestMoves: isBest ? moves : stats.bestMoves,
        };

        // runs once per win, so the extra render is fine
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setStats(next);
        setNewBest(isBest);
        Storage.set(Storage.STORAGE_KEYS.MEMORY, next).catch(() => {});
        // only run when `won` flips to true, not when stats/moves change
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [won]);

    //cancel a pending flip-back if the player leaves the screen
    useEffect(() => {
        return () => {
            if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
        };
    }, []);

    function handlePress(index: number) {
        const card = cards[index];

        //ignore taps on cards already showing, or if 2 are already up
        if (card.flipped || card.matched || selected.length === 2) return;

        //first card of the turn: just flip it
        if (selected.length === 0) {
            setCards((prev) =>
                prev.map((c, i) => (i === index ? { ...c, flipped: true } : c))
            );
            setSelected([index]);
            return;
        }

        //second card: that's one move, then compare with the first
        setMoves((m) => m + 1);
        const first = selected[0];

        if (cards[first].face === card.face) {
            //match: lock both cards face up and start the next turn
            setCards((prev) =>
                prev.map((c, i) =>
                    i === first || i === index ? { ...c, flipped: false, matched: true } : c
                )
            );
            setSelected([]);
        } else {
            //no match: show the second card, then flip both back
            setCards((prev) =>
                prev.map((c, i) => (i === index ? { ...c, flipped: true } : c))
            );
            setSelected([first, index]); //length 2 blocks taps during the delay

            flipBackTimer.current = setTimeout(() => {
                setCards((prev) =>
                    prev.map((c, i) =>
                        i === first || i === index ? { ...c, flipped: false } : c
                    )
                );
                setSelected([]);
            }, 800);
        }
    }

    function resetGame() {
        if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
        setCards(makeDeck());
        setSelected([]);
        setMoves(0);
        setNewBest(false);
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.statsRow}>
                <Text style={[styles.moves, { color: colors.text }]}>Moves: {moves}</Text>
                <Text style={[styles.moves, { color: colors.text }]}>Best: {stats.bestMoves ?? '–'}</Text>
            </View>

            <View style={styles.grid}>
                {cards.map((card, index) => {
                    const faceUp = card.flipped || card.matched;
                    return (
                        <Pressable
                            key={card.id}
                            style={[
                                styles.card,
                                card.flipped && styles.cardFlipped,
                                card.matched && styles.cardMatched,
                            ]}
                            onPress={() => handlePress(index)}>
                            <Text
                                style={[
                                    styles.face,
                                    faceUp ? styles.faceUp : styles.faceDown,
                                    card.matched && styles.faceMatched,
                                ]}>
                                {faceUp ? card.face : '?'}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {won && (
                <View style={styles.winBox}>
                    <Text style={[styles.winText, { color: colors.text }]}>You won in {moves} moves!</Text>
                    {newBest && <Text style={styles.newBest}>New best score!</Text>}
                    <Pressable style={styles.playAgain} onPress={resetGame}>
                        <Text style={styles.playAgainText}>Play again</Text>
                    </Pressable>
                </View>
            )}
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,       //fills the screen when short, scrolls when taller
        justifyContent: 'center',
        padding: 16,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 10,
    },
    card: {
        width: '23%',      //four per row, leftover space becomes the gaps
        aspectRatio: 1,    //keeps cards square on any screen size
        borderRadius: 12,
        backgroundColor: '#4a6cf7',
        borderWidth: 2,
        borderColor: '#3b5be0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardFlipped: {
        backgroundColor: '#ffffff',
        borderColor: '#4a6cf7',
    },
    cardMatched: {
        backgroundColor: '#dcfce7',
        borderColor: '#22c55e',
    },
    face: {
        fontSize: 34,
        fontWeight: '800',
        fontVariant: ['tabular-nums'], //all digits the same width
    },
    faceDown: {
        color: 'rgba(255, 255, 255, 0.6)',
    },
    faceUp: {
        color: '#1e3a8a',
    },
    faceMatched: {
        color: '#15803d',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    moves: {
        fontSize: 20,
        fontWeight: '600',
    },
    newBest: {
        fontSize: 18,
        fontWeight: '700',
        color: '#a855f7',
    },
    winBox: {
        alignItems: 'center',
        marginTop: 24,
        gap: 12,
    },
    winText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    playAgain: {
        backgroundColor: '#a855f7',
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 10,
    },
    playAgainText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});