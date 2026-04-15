import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet,
} from 'react-native';
import { colors } from '../constants/colors';
import { fonts } from '../constants/fonts';
import { Images } from '../constants/images';

const CustomInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    leftComponent,
    rightComponent,
    keyboardType = 'default',
    error,
}) => {
    const [secure, setSecure] = useState(secureTextEntry);

    return (
        <View style={styles.container}>

            {/* Label */}
            {label && <Text style={styles.label}>{label}</Text>}

            {/* Input Box */}
            <View style={[styles.inputContainer, error && { borderColor: colors.primary }]}>

                {/* Left */}
                {leftComponent && <View>{leftComponent}</View>}

                {/* Input */}
                <TextInput
                    style={[styles.input, { color: '#000' }]} // ✅ FORCE COLOR
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#999"
                    secureTextEntry={secure}
                    keyboardType={keyboardType}
                    autoCorrect={false}
                    autoCapitalize="none"
                    selectionColor={colors.primary}
                />

                {/* Password Toggle */}
                {secureTextEntry && (
                    <TouchableOpacity onPress={() => setSecure(!secure)}>
                        <Image source={secure ? Images.eyeoff : Images.eye} style={styles.eye} />
                    </TouchableOpacity>
                )}

                {/* Right */}
                {rightComponent && <View>{rightComponent}</View>}
            </View>

            {/* Error */}
            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
};

export default CustomInput;

const styles = StyleSheet.create({
    container: {
        marginBottom: 18,
    },

    label: {
        fontSize: 14,
        fontFamily: fonts.medium,
        marginBottom: 5,
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 55,
    },

    input: {
        flex: 1,
        fontSize: 15,
        fontFamily: fonts.regular,
    },

    eye: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
        marginRight: 10,

    },

    error: {
        color: 'red',
        fontSize: 12,
        marginTop: 3,
        fontFamily: fonts.regular,
        alignSelf: 'flex-end'
    },
});