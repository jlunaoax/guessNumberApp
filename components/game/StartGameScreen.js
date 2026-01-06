import PrimaryButton from '../ui/primaryButton';
import React, { useState, useEffect } from 'react';
import { 
  Alert, 
  StyleSheet, 
  Text, 
  TextInput, 
  View, 
  useWindowDimensions, 
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Keyboard
} from 'react-native';
import Color from '../../constants/colors';

function StartGameScreen ({ onStartGame }) {
  const [enteredValue, setEnteredValue] = useState('');
  const { width, height } = useWindowDimensions();
  const [keyboardStatus, setKeyboardStatus] = useState('Keyboard Hidden');

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardStatus('Keyboard Shown');
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardStatus('Keyboard Hidden');
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const numberInputHandler = (inputText) => {
    setEnteredValue(inputText.replace(/[^0-9]/g, ''));
  };

  const startGameHandler = () => {
    const chosenNumber = parseInt(enteredValue);
    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert('Invalid number!', 'Number must be between 1 and 99.', [
        { text: 'Okay', style: 'destructive', onPress: () => resetGameHandler() },
      ]);
      return;
    }
    // Start the game with chosenNumber
    // You can navigate or set state here
    onStartGame(chosenNumber);
  };

  const resetGameHandler = () => {
    setEnteredValue('');
  };

  const marginTopDistance = height < 400 ? 30 : 100;
  const paddingDistance = height < 400 ? 12 : 24;
  const widthDistance = width < 400 ? 300 : 500;
  const platformTitle = Platform.OS === 'android' ? 'Start a New Game Android!' : 'Start a New Game IOS!';

  return (
    <ScrollView style={[styles.screen, { width: widthDistance }]}>
      <KeyboardAvoidingView style={styles.screen} behavior="position">
        <View style={[styles.rootContainer, { marginTop: marginTopDistance, padding: paddingDistance }]}>
          <Text style={styles.title}>{platformTitle}</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType={Platform.OS === 'ios' ? 'number-pad' : 'numeric'}
              maxLength={2}
              value={enteredValue}
              onChangeText={numberInputHandler}
              onSubmitEditing={Keyboard.dismiss}
            />
            <View style={styles.buttonsContainer}>
              <PrimaryButton title="Start Game" onPress={startGameHandler} />
              <PrimaryButton title="Reset Game" onPress={resetGameHandler} />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: 500,
  },
  rootContainer: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    marginTop: 300,
    width: '100%',
    // justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    fontFamily: 'open-sans-bold',
    borderWidth: Platform.select({ ios: 0, android: 2 }),
    color: Color.textColor
  },
  inputContainer: {
    width: 300,
    maxWidth: '100%',
    alignItems: 'center'
  },
  input: {
    width: 90,
    textAlign: 'center',
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    marginBottom: 16,
    fontSize: 18,
    color: Color.textColor
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
    width: '100%'
  }
});

export default StartGameScreen;