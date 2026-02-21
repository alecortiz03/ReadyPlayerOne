import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from "react-native";
import { registerUser } from "../services/authService"; // adjust path if needed

export default function Register({navigation}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const onRegister = async () => {
    // quick front-end validation
    if (!firstName || !lastName || !username || !email || !password) {
      Alert.alert("Missing info", "Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const result = await registerUser({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      });

      Alert.alert("Success", result?.message || "User registered successfully");
      navigation.reset({
  index: 0,
  routes: [{ name: "Home" }],
});
      // TODO: navigate to Login, etc.
      // navigation.navigate("Login");
    } catch (err) {
      Alert.alert("Register failed", err.message || "Something went wrong");
    } finally {
      setLoading(false);
      
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/PageBackgrounds/RegisterScreen.png")}
      style={styles.container}
      blurRadius={10}
    >
      {/* ✅ Tap outside to close keyboard */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={{ flex: 1, width: "100%" }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
        >
          {/* ✅ Scroll + allow tapping inputs while keyboard open */}
          <ScrollView
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <TextInput
              style={styles.input}
              placeholder="First Name"
              placeholderTextColor="#FFFFFF"
              value={firstName}
              onChangeText={setFirstName}
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Last Name"
              placeholderTextColor="#FFFFFF"
              value={lastName}
              onChangeText={setLastName}
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#FFFFFF"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#FFFFFF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#FFFFFF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={onRegister}
            />

            <TouchableOpacity
              style={[styles.registerButton, loading && { opacity: 0.6 }]}
              onPress={onRegister}
              disabled={loading}
            >
              <Text style={styles.registerButtonText}>
                {loading ? "Signing Up..." : "Sign Up"}
              </Text>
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
  },
  form: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 30,
  },
  input: {
    width: "80%",
    height: 50,
    backgroundColor: "#251d2b7a",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    color: "#FFFFFF",
  },
  registerButton: {
    backgroundColor: "#2bee4b7a",
    padding: 10,
    borderRadius: 8,
    width: "80%",
    height: 50,
    marginTop: 10,
    justifyContent: "center",
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});