import { StyleSheet, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import colors from '../../constants/colors';


function PrimaryButton ({ children, title, onPress, disabled }) {
    const { width } = useWindowDimensions();

    if (!children && !title) {
        return null;
    }
    if (!children) {
        if (width > 500) {
            children = <Text style={styles.textWide}>{title}</Text>;
        } else {
            children = <Text style={styles.text}>{title}</Text>;
        }
    }

    if (width > 500) {
        return (
            <TouchableOpacity
                style={[styles.buttonWide, disabled && styles.disabled]}
                onPress={onPress}
                disabled={disabled}
                activeOpacity={0.8}
            >
                {children}
            </TouchableOpacity>
        );
    }
    return (
    <TouchableOpacity
        style={[styles.button, disabled && styles.disabled]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
    >
        {children}
    </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.btnPrimary,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonWide: {
        backgroundColor: colors.btnPrimary,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: 'center',
        width: '100%',
        height: 40,
    },
    disabled: {
        backgroundColor: colors.btnDisabled,
    },
    text: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    textWide: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
});

export default PrimaryButton;