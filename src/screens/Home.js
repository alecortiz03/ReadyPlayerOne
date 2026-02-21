import React, {useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, TextInput, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, ScrollView, Platform, Alert } from 'react-native';
import {loginUser} from '../services/authService'; // adjust path if needed
import { saveSession } from "../services/authStorage";
export default function Home({navigation}) {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const onLogin = async () => {
        console.log("Attempting login with:", { identifier, password });
        if (!identifier || !password) {
            Alert.alert("Missing info", "Please fill in all fields.");
            return;
        }
        try {
            const data = await loginUser({ identifier, password });
            Alert.alert("Success", data.message);
            await saveSession({ token: data.token, user: data.user });
            console.log("Session saved:", { token: data.token, user: data.user });
            navigation.reset({
                index: 0,
                routes: [{ name: "MainTabs" }],
            });
            // Navigate to the next screen or perform other actions
        } catch (error) {
            Alert.alert("Error", error.message);
        }
    };
    return (
        <ImageBackground source={require('../../assets/PageBackgrounds/HomeScreen.png')} style={styles.container} blurRadius={10}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <KeyboardAvoidingView
                      style={{ flex: 1, width: "100%" }}
                      behavior={Platform.OS === "ios" ? "padding" : "height"}
                      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
                    >
                        <ScrollView
                                    contentContainerStyle={styles.form}
                                    keyboardShouldPersistTaps="handled"
                                    showsVerticalScrollIndicator={false}
                                  >
            <TextInput style={styles.input} placeholder="Username/Email" placeholderTextColor="#FFFFFF" value={identifier} onChangeText={setIdentifier} />
            <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#FFFFFF" secureTextEntry={true} value={password} onChangeText={setPassword} />
            <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.registerButton} onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerButtonText}>Sign Up</Text>
            </TouchableOpacity>
            </ScrollView>
            </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        top: 250,
        alignSelf: 'center',
        width: '80%',
        height: 50,
        backgroundColor: '#251d2b7a',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 10,
        color: '#FFFFFF',
    },
    loginButton: {
        alignSelf: 'center',
        top: 300,
        backgroundColor: '#cd19f1a1',
        padding: 10,
        borderRadius: 8,
        width: '80%',
        height: 50,
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
        top: 6,
    },
    registerButton: {
        alignSelf: 'center',
        top: 325,
        backgroundColor: '#2bee4b7a',
        padding: 10,
        borderRadius: 8,
        width: '80%',
        height: 50,
        marginTop: 10,
    },
    registerButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
        top: 6,
    },
});