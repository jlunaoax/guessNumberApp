import PrimaryButton from '../ui/primaryButton';
import Title from '../ui/Title';
import ValueGuessed from './valueGuessed';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';
import NumberContainer from './NumberContainer';

function randomGuess(min, max, exclude) {
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    if (randomNumber === exclude) {
        return randomGuess(min, max, exclude);
    } else {
        return randomNumber;
    }
}

let minBoundary = 1;
let maxBoundary = 100;


function GameScreen (props) {
    const [enteredNumber, setEnteredNumber] = useState(() => {return {text: randomGuess(1, 100, props.chosenNumber).toString(), key: Math.random().toString()}});
    const [message, setMessage] = useState('');
    // const [targetNumber, setTargetNumber] = useState(() => Math.floor(Math.random() * 100) + 1);
    const [targetNumber, setTargetNumber] = useState(props.chosenNumber);
    const [enteredNumbers, setEnteredNumbers] = useState([]); // Array to store numbers entered
    const { width, height } = useWindowDimensions();

    /*const handleInputChange = (input: string) => {
        setEnteredNumber(input.replace(/[^0-9]/g, ''));
    };*/

    const ValidEnteredNumber = () => {
        const guess = getEnteredNumberValue();
        console.log('guess:', guess);
        console.log('targetNumber:', targetNumber);
        if (isNaN(guess) || guess < 1 || guess > 100) {
            Alert.alert('Invalid number!', 'Enter a number between 1 and 100.');
            return;
        }
        if (guess === targetNumber) {
            setMessage('Congratulations! You guessed the number!');
            props.onGameOver(enteredNumbers);
        } else if (guess < targetNumber) {
            setMessage('Try higher!');
        } else {
            setMessage('Try lower!');
        }
    };

    const getEnteredNumberValue = () => {
        return parseInt(enteredNumber.text);
    }

    const nextGuessHandler = (direction) => {
        if ((direction === 'lower' && getEnteredNumberValue() < targetNumber) ||
            (direction === 'higher' && getEnteredNumberValue() > targetNumber)) {
            Alert.alert("Don't lie!", 'You know that this is wrong...', [{ text: 'Sorry!', style: 'cancel' }]);
            return;
        }
        if (direction === 'lower') {
            maxBoundary = getEnteredNumberValue();
        } else {
            minBoundary = getEnteredNumberValue() + 1;
        }
        const nextGuess = randomGuess(minBoundary, maxBoundary, getEnteredNumberValue());
        setEnteredNumber({text: nextGuess.toString(), key: Math.random().toString()});
        setEnteredNumbers(prev => [...prev, {text: enteredNumber.text, key: Math.random().toString()}]); // Add guess to array
        console.log(enteredNumber.text);
    }

    /* const handleHigher = () => {
        const nextGuess = getEnteredNumberValue() + 1;
        setEnteredNumber({text: nextGuess.toString(), key: Math.random().toString()});
        setEnteredNumbers(prev => [...prev, {text: nextGuess.toString(), key: Math.random().toString()}]); // Add guess to array
        ValidEnteredNumber();
    };

    const handleLower = () => {
        const nextGuess = getEnteredNumberValue() - 1;
        setEnteredNumber({text: nextGuess.toString(), key: Math.random().toString()});
        setEnteredNumbers(prev => [...prev, {text: nextGuess.toString(), key: Math.random().toString()}]); // Add guess to array
        ValidEnteredNumber();
    };

    const handleReset = () => {
        setEnteredNumber(randomGuess());
        setMessage('');
        setTargetNumber(props.chosenNumber);
        setEnteredNumbers([]); // Reset entered numbers array
    };*/

    useEffect(() => {
        if (getEnteredNumberValue() !== null) {
            ValidEnteredNumber();
        }
    }, [enteredNumber]);

    let content = (
    <>
        <NumberContainer number={enteredNumber.text}></NumberContainer>
        <View style={styles.sectionContainer}>
            <Text style={styles.text}>Higher or lower?</Text>
            <View style={styles.buttonGroup}>
                <PrimaryButton onPress={nextGuessHandler.bind(this, 'higher')}>
                    <AntDesign name="plus-circle" size={24} color="white" />
                </PrimaryButton>
                <PrimaryButton onPress={nextGuessHandler.bind(this, 'lower')}>
                    <AntDesign name="minus-circle" size={24} color="white" />
                </PrimaryButton>
            </View>
        </View>
        {message ? <Text style={styles.message}>{message}</Text> : null}
    </>
    );

    if (width > 500) {
        content = (
            <>
                <Text style={styles.textWide}>Higher or lower?</Text>
                <View style={styles.buttonGroupWide}>
                    <PrimaryButton onPress={nextGuessHandler.bind(this, 'higher')}>
                        <AntDesign name="plus-circle" size={24} color="white" />
                    </PrimaryButton>
                    <NumberContainer number={enteredNumber.text}></NumberContainer>
                    <PrimaryButton onPress={nextGuessHandler.bind(this, 'lower')}>
                        <AntDesign name="minus-circle" size={24} color="white" />
                    </PrimaryButton>
                </View>
                {message ? <Text style={styles.message}>{message}</Text> : null}
                
            </>
        );
    }

    return (
        <View style={[styles.container, {marginTop: height < 500 ? 5 : 30}]}>
            <Title>Opponent Guess!</Title>
            {content}
            <View style={{flex: 2, width: '100%'}}>
                <FlatList
                    showsVerticalScrollIndicator={false} alwaysBounceHorizontal={false}
                    data={enteredNumbers}
                    renderItem={({ item, index }) => <ValueGuessed position={index + 1} value={item.text} />}
                    keyExtractor={(item) => item.key}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 2,
        flexDirection: 'column',
        marginTop: 30,
        // padding: 30,
        alignItems: 'center',
        width: '100%',
        //justifyContent: 'center'
        //backgroundColor: '#fff',
    },
    sectionContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '80%',
        marginBottom: 24,
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginRight: '10%',
        marginLeft: '10%',
    },
    buttonGroupWide: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginRight: '10%',
        marginLeft: '10%',
        alignItems: 'center',
    },
    message: {
        fontSize: 18,
        textAlign: 'center',
        color: '#fff',
    },
    text: {
        fontSize: 18,
        textAlign: 'center',
        color: '#fff',
        paddingBottom: 12,
        fontWeight: 'bold',
        
    },
    textWide: {
        fontSize: 18,
        textAlign: 'center',
        color: '#fff',
        paddingBottom: 2,
        fontWeight: 'bold',
        
    }
});

export default GameScreen;