import { StyleSheet, Text, View, Dimensions } from 'react-native';

function Title ({ children }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{children}</Text>
        </View>
    );
};

const deviceWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    container: {
        marginVertical: deviceWidth > 400 ? 1 : 16,
        marginBottom: deviceWidth > 400 ? 16 : 5,
        alignItems: 'center',
    },
    title: {
        fontFamily: 'open-sans-bold',
        fontSize: 24,
        color: '#222',
        textAlign: 'center',
        padding: 12,
        borderColor: '#222',
        borderWidth: 2,
        borderRadius: 8,
        maxWidth: '80%',
        width: 250,
    },
});

export default Title;