import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

import Color from '../../constants/colors';

const NumberContainer = ({ number }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.number}>{number}</Text>
        </View>
    );
};

const deviceWidth = Dimensions.get('window').width;
const deviceHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
    container: {
        borderWidth: 2,
        borderColor: Color.btnPrimary,
        padding: deviceWidth < 380 ? 5 : 10,
        margin: deviceWidth < 380 ? 12 : 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    number: {
        color: Color.textColor,
        fontSize: deviceHeight < 400 ? 24 : 36,
        textAlign: 'center',
        fontFamily: 'open-sans-bold',
        maxWidth: '80%',
        width: 250,
    },
});

export default NumberContainer;