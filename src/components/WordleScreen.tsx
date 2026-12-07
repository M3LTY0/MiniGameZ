import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { ThemeContext } from '../context/ThemeContext';
import * as Storage from '../lib/storage';

const WORDS = [
    'ABOUT',
    'OTHER',
    'WHICH',
    'THEIR',
    'THERE',
    'FIRST',
    'WOULD',
    'THESE',
    'CLICK',
    'PRICE',
    'STATE',
    'EMAIL',
    'WORLD',
    'MUSIC',
    'AFTER',
    'VIDEO',
    'WHERE',
    'BOOKS',
    'LINKS',
    'YEARS',
    'ORDER',
    'ITEMS',
    'GROUP',
    'UNDER',
    'GAMES',
    'COULD',
    'GREAT',
    'HOTEL',
    'STORE',
    'TERMS',
    'RIGHT',
    'LOCAL',
    'THOSE',
    'USING',
    'PHONE',
    'FORUM',
    'BASED',
    'BLACK',
    'CHECK',
    'INDEX',
    'BEING',
    'WOMEN',
    'TODAY',
    'SOUTH',
    'PAGES',
    'FOUND',
    'HOUSE',
    'PHOTO',
    'POWER',
    'WHILE',
    'THREE',
    'TOTAL',
    'PLACE',
    'THINK',
    'NORTH',
    'POSTS',
    'MEDIA',
    'SINCE',
    'GUIDE',
    'BOARD',
    'WHITE',
    'SMALL',
    'TIMES',
    'SITES',
    'LEVEL',
    'HOURS',
    'IMAGE',
    'TITLE',
    'SHALL',
    'CLASS',
    'STILL',
    'MONEY',
    'EVERY',
    'VISIT',
    'TOOLS',
    'REPLY',
    'VALUE',
    'PRESS',
    'LEARN',
    'PRINT',
    'STOCK',
    'POINT',
    'SALES',
    'LARGE',
    'TABLE',
    'START',
    'MODEL',
    'HUMAN',
]

type LetterStatus =
  | 'correct'
  | 'present'
  | 'absent';

type GuessResult = {
  word: string;
  result: LetterStatus[];
};

const EMPTY_LETTERS = ['', '', '', '', ''];

export default function WordleScreen() {
  const { colors } = useContext(ThemeContext);
  const [answer, setAnswer] = useState(
    // eslint-disable-next-line react-hooks/purity
    WORDS[Math.floor(Math.random() * WORDS.length)]
  );

  const [letters, setLetters] = useState<string[]>(EMPTY_LETTERS);
  const inputRefs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);
  const guess = letters.join('');
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const headerHeight = useHeaderHeight();

  // Keep the input boxes in view when the keyboard opens or a guess is added
  const scrollToBottom = () => {
    scrollRef.current?.scrollToEnd({ animated: true });
  };
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [stats, setStats] = useState<Storage.WordleStats>({ played: 0, won: 0 });

  //load saved stats when the screen opens
  useEffect(() => {
    Storage.get<Storage.WordleStats>(Storage.STORAGE_KEYS.WORDLE)
      .then((saved) => {
        if (saved) setStats(saved);
      })
      .catch(() => {}); //no saved stats is fine, keep the defaults
  }, []);

  const checkWord = (
    word: string
  ): LetterStatus[] => {
    const result: LetterStatus[] = Array(5).fill('absent');
    const remaining = answer.split('');

    for (let i = 0; i < 5; i++) {
      if (word[i] === answer[i]) {
        result.push('correct');
        result[i] = 'correct';
        remaining[i] = '';
    }
}
    for (let i = 0; i < 5; i ++) {
        if(result[i] !== 'correct') {
            const index = remaining.indexOf(word[i]);

            if (index !== -1) {
                result[i] = 'present';
                remaining[index] = '';
            
            }
        }

    }

    return result;
};

  const submitGuess = () => {
    if (guess.length !== 5 || gameOver) return;

    const upperGuess = guess.toUpperCase();

    const newGuess: GuessResult = {
      word: upperGuess,
      result: checkWord(upperGuess),
    };

    const updatedGuesses = [...guesses, newGuess];

    setGuesses(updatedGuesses);
    setLetters(EMPTY_LETTERS);
    inputRefs.current[0]?.focus();

    const isWin = upperGuess === answer;
    if (isWin || updatedGuesses.length >= 6) {
      setGameOver(true);
      saveGame(isWin);
    }
  };

  //record one finished game and save it
  const saveGame = (isWin: boolean) => {
    const next: Storage.WordleStats = {
      played: stats.played + 1,
      won: stats.won + (isWin ? 1 : 0),
    };
    setStats(next);
    Storage.set(Storage.STORAGE_KEYS.WORDLE, next).catch(() => {});
  };

  const changeLetter = (index: number, text: string) => {
    // Keep only the most recently typed character, and only A–Z
    const letter = text.slice(-1).toUpperCase().replace(/[^A-Z]/g, '');

    setLetters((prev) => {
      const next = [...prev];
      next[index] = letter;
      return next;
    });

    if (letter && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    // Backspace in an empty box clears the previous box and moves back to it
    if (key === 'Backspace' && letters[index] === '' && index > 0) {
      setLetters((prev) => {
        const next = [...prev];
        next[index - 1] = '';
        return next;
      });
      inputRefs.current[index - 1]?.focus();
    }
  };

  const resetGame = () => {
    setGuesses([]);
    setLetters(EMPTY_LETTERS);
    setGameOver(false);

    setAnswer(
        WORDS[Math.floor(Math.random() * WORDS.length)]
    );
  };

  const won = guesses.some(
    (g) => g.word === answer
  );

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={styles.flex}
    >
    <ScrollView
      ref={scrollRef}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      onLayout={scrollToBottom}
      onContentSizeChange={scrollToBottom}
    >
      <Text style={[styles.title, { color: colors.text }]}>Wordle</Text>

      {guesses.map((row, index) => (
        <View key={index} style={styles.row}>
          {row.word.split('').map((letter, i) => (
            <View
              key={i}
              style={[
                styles.tile,
                row.result[i] === 'correct' &&
                  styles.green,
                row.result[i] === 'present' &&
                  styles.yellow,
                row.result[i] === 'absent' &&
                  styles.gray,
              ]}
            >
              <Text style={styles.tileText}>
                {letter}
              </Text>
            </View>
          ))}
        </View>
      ))}

      {!gameOver && (
        <>
          <View style={styles.inputRow}>
            {letters.map((letter, i) => (
              <TextInput
                key={i}
                ref={(el) => {
                  inputRefs.current[i] = el;
                }}
                value={letter}
                onChangeText={(text) => changeLetter(i, text)}
                onKeyPress={(e) => handleKeyPress(i, e.nativeEvent.key)}
                onSubmitEditing={submitGuess}
                submitBehavior="submit"
                autoCapitalize="characters"
                autoCorrect={false}
                selectTextOnFocus
                style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              />
            ))}
          </View>

          <Pressable
            style={styles.button}
            onPress={submitGuess}
          >
            <Text style={styles.buttonText}>
              Guess
            </Text>
          </Pressable>
        </>
      )}

      {gameOver && (
        <View>
          <Text style={[styles.result, { color: colors.text }]}>
            {won
              ? 'You  Win!'
              : `Word was ${answer}`}
          </Text>

          <Pressable
            style={styles.button}
            onPress={resetGame}
          >
            <Text style={styles.buttonText}>
              Play Again
            </Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },

  tile: {
    width: 55,
    height: 55,
    margin: 3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },

  tileText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  green: {
    backgroundColor: '#22c55e',
  },

  yellow: {
    backgroundColor: '#eab308',
  },

  gray: {
    backgroundColor: '#333334',
  },

  inputRow: {
    flexDirection: 'row',
    marginTop: 20,
  },

  input: {
    width: 55,
    height: 55,
    margin: 3,
    borderWidth: 2,
    borderColor: '#9ca3af',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },

  button: {
    marginTop: 12,
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  result: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
});