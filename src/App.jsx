// style
import './App.css';

//React
import { useCallback, useEffect, useState } from 'react';

// data
import { wordsList } from '../src/data/words';

// components
import StartScreen from './components/StartScreen';
import Game from './components/Game';
import GameOver from './components/GameOver';

const stages = [
  { id: 1, name: 'start' },
  { id: 2, name: 'game' },
  { id: 3, name: 'end' },
];

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name);
  const [words] = useState(wordsList);

  const [pickedWord, setPickWord] = useState('');
  const [pickedCategory, setPickCategory] = useState('');
  const [letters, setLetters] = useState([]);
  const [guessedLetter, setGuessedLetter] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [guesses, setGuesses] = useState(3);
  const [score, setScore] = useState(0);
  const gessesQty = 3;

  const pickWordAndCategory = useCallback(() => {
    //random category
    const categories = Object.keys(words);
    const category =
      categories[Math.floor(Math.random() * Object.keys(categories).length)];

    //random word
    const word =
      words[category][Math.floor(Math.random() * words[category].length)];

    return { word, category };
  }, [words]);

  // start the secret word game
  const startGame = useCallback(() => {
    //clear all letters

    clearLetterStates();

    //pickWord and pick category
    const { word, category } = pickWordAndCategory();

    //create an array of letter
    let wordLetters = word.toLowerCase().split('');

    //fill states
    setPickWord(word);
    setPickCategory(category);
    setLetters(wordLetters);

    setGameStage(stages[1].name);
  }, [pickWordAndCategory]);

  //process the letter input
  const verifyLetter = (letter) => {
    const normalizedLetter = letter.toLowerCase();

    //check if letter has already been utilized
    if (
      guessedLetter.includes(normalizedLetter) ||
      wrongLetters.includes(normalizedLetter)
    ) {
      return;
    }

    //push guessed letter or remoce a guess
    if (letters.includes(normalizedLetter)) {
      setGuessedLetter((actualGuessedLetters) => [
        ...actualGuessedLetters,
        normalizedLetter,
      ]);
    } else {
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedLetter,
      ]);

      setGuesses((actualGuesses) => actualGuesses - 1);
    }
  };
  const clearLetterStates = () => {
    setGuessedLetter([]);
    setWrongLetters([]);
  };

  useEffect(() => {
    if (guesses <= 0) {
      //reset all states

      clearLetterStates();

      setGameStage(stages[2].name);
    }
  }, [guesses]);

  //check win condition

  useEffect(() => {
    const uniqueLetters = [...new Set(letters)];

    if (guessedLetter.length === uniqueLetters.length) {
      //add score

      setScore((actualScore) => actualScore + 100);

      //restart game with new word
      startGame();
    }
  }, [guessedLetter, letters, startGame]);

  //restarts the game
  const retry = () => {
    setScore(0);
    setGuesses(gessesQty);
    setGameStage(stages[0].name);
  };

  return (
    <div className='app'>
      {gameStage === 'start' && <StartScreen startGame={startGame} />}
      {gameStage === 'game' && (
        <Game
          verifyLetter={verifyLetter}
          pickedWord={pickedWord}
          pickedCategory={pickedCategory}
          letters={letters}
          guessedLetter={guessedLetter}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}
      {gameStage === 'end' && <GameOver retry={retry} score={score} />}
    </div>
  );
}

export default App;
