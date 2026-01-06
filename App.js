import { use, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, StyleSheet } from 'react-native';
import StartGameScreen from './components/game/StartGameScreen';
import GameScreen from './components/game/GameScreen';
import Colors from './constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import GameOverScreen from './components/game/GameOverScreen';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar} from 'expo-status-bar';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [chosenNumber, setChosenNumber] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [enteredNumbers, setEnteredNumbers] = useState([]);
  
  function startGameHandler(selectedNumber) {
    setChosenNumber(selectedNumber);
    setGameOver(false);
  }

  const [fontsLoaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  });

  if (fontsLoaded) {
    SplashScreen.hide();
  }

  function gameOverHandler(enteredNumbers) {
    setEnteredNumbers(enteredNumbers);
    setGameOver(true);
  }

  function startNewGameHandler() {
    setChosenNumber(null);
    setEnteredNumbers([]);
    setGameOver(false);
  }

  let screen = <StartGameScreen onStartGame={startGameHandler} />;
  if (chosenNumber) {
    screen = <GameScreen chosenNumber={chosenNumber} onGameOver={gameOverHandler} />;
  }
  if (gameOver && chosenNumber) {
    screen = <GameOverScreen chosenNumber={chosenNumber} onRestart={startNewGameHandler} enteredNumbers={enteredNumbers} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient colors={[Colors.primary700, Colors.secondary700, Colors.accent700]} style={styles.container}>
        <ImageBackground
          source={require('./assets/background.png')}
          style={styles.background}
          resizeMode='cover'
          imageStyle={styles.ImageBackground}
        >
          <SafeAreaView style={styles.container}>
            {screen}
          </SafeAreaView>
        </ImageBackground>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  ImageBackground: {
    opacity: 0.15,
  },
});
