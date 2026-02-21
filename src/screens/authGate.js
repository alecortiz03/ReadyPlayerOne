import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { getSession, clearSession } from "../services/authStorage";
import { fetchMe } from "../services/api"; // calls GET /me with Bearer token

export default function AuthGate({ navigation }) {
  useEffect(() => {
    (async () => {
      //const { token } = await getSession();
      const session = await getSession();
      const token = session?.token;

      // No token saved -> go to login
      if (!token) {
        navigation.reset({ index: 0, routes: [{ name: "Home" }] });
        return;
      }

      // Token exists -> verify with backend
      try {
        await fetchMe(); // should succeed if token valid
        navigation.reset({ index: 0, routes: [{ name: "MainTabs" }] });
      } catch (e) {
        // Token invalid/expired -> clear + go login
        await clearSession();
        navigation.reset({ index: 0, routes: [{ name: "Home" }] });
      }
    })();
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}