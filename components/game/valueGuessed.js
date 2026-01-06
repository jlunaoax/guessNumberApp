import { StyleSheet, Text, View } from 'react-native';

import colors from '../../constants/colors';

function ValueGuessed ({ position, value }) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>#{position}</Text>
            <Text style={styles.text}>Value: {value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 8,
        marginRight: '5%',
        marginLeft: '5%',
        marginVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        //alignItems: 'center',
        borderWidth: 2,
        borderColor: '#4e0329',
        borderRadius: 8,
        width: '90%',
        //marginVertical: 16,
        backgroundColor: colors.btnPrimary,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        shadowOpacity: 0.25,
        elevation: 4,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default ValueGuessed;