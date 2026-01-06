import { StyleSheet, Text, View, Image, useWindowDimensions, ScrollView } from 'react-native';
import PrimaryButton from '../ui/primaryButton';

function GameOverScreen ({ enteredNumbers, chosenNumber, onRestart }) {
    const { width, height } = useWindowDimensions();

    let imageSize = 300;

    if (width < 380) {
        imageSize = 150;
    }
    if (height < 450) {
        imageSize = 90;
    }

    const imageStyle = {
        width: imageSize,
        height: imageSize,
        borderRadius: imageSize / 2,
        borderWidth: imageSize / 100,
        marginBottom: imageSize / 25,
    };

    return (
        <ScrollView contentContainerStyle={styles.screen} showsVerticalScrollIndicator={false} alwaysBounceHorizontal={false}>
            <View style={styles.container}>
                <Text style={styles.title}>Game Over!</Text>
                <Image
                    source={require('../../assets/success.png')}
                    style={[styles.imageView, imageStyle]}
                />
                <Text style={styles.text}>Number was: <Text style={styles.highlight}>{chosenNumber}</Text></Text>
                <Text style={styles.text}>Rounds taken: <Text style={styles.highlight}>{enteredNumbers.length}</Text></Text>
                <View style={{ marginTop: 30 }}>
                    <PrimaryButton title="Start New Game" onPress={onRestart} />
                </View>
            </View>
        </ScrollView>
    );
};

// const deviceWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    screen: {
        //flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'open-sans-bold',
        marginBottom: 10,
        color: '#e63946',
    },
    text: {
        fontSize: 20,
        //marginVertical: 8,
        fontFamily: 'open-sans',
    },
    highlight: {
        color: 'white',
        fontWeight: 'bold',
    },
    imageView: {
        //width: deviceWidth < 380 ? 150 : 300,
        //height: deviceWidth < 380 ? 150 : 300,
        //borderRadius: deviceWidth < 380 ? 75 : 150,
        //borderWidth: deviceWidth < 380 ? 1.5 : 3,
        borderColor: '#e63946',
        overflow: 'hidden',
        //marginBottom: deviceWidth < 380 ? 12 : 24,
    },
});

export default GameOverScreen;