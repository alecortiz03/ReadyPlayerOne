import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
export default function Settings() {
    return (
        <ImageBackground source={require('../../assets/PageBackgrounds/DashboardScreen.png')} style={styles.container} blurRadius={10}>
            <Text style={styles.text}>Settings coming soon!</Text>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        color: '#FFFFFF',
    },
});