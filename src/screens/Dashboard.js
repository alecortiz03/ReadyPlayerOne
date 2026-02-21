import React, { useState, useEffect } from "react";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";
WebBrowser.maybeCompleteAuthSession();
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { clearSession, getUser } from "../services/authStorage";
import { useNavigation } from "@react-navigation/native";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const u = await getUser();
      setUser(u);
    })();
  }, []);

  const onLogout = async () => {
    await clearSession();
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };



  return (
    <ImageBackground
      source={require("../../assets/PageBackgrounds/DashboardScreen.png")}
      style={styles.container}
      blurRadius={10}
    >
      {/* ✅ FIXED TOP BAR (never scrolls) */}
      <View style={styles.mainElements}>
        <TouchableOpacity style={styles.userCard}>
          <Image
            source={require("../../assets/Icons/userIcon.png")}
            style={styles.userIcon}
          />
          <Text style={styles.username}>{user?.username ?? "Loading..."}</Text>
          <Text style={styles.points}>{user?.points ?? 55} Points</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* ✅ SCROLLABLE CONTENT (moves under the fixed bar) */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Put all the stuff you want to scroll here */}
        <Text style={styles.sectionTitle}>Dashboard Content</Text>
        <View style={styles.MainStats}>
            <Text style={styles.mainStatsText}>Main Stats</Text>
            
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const TOP_BAR_HEIGHT = 140;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* fixed layer */
  mainElements: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: TOP_BAR_HEIGHT,
    paddingTop: 40,
    paddingHorizontal: 20,
    zIndex: 10, // keep it above scroll
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logoutButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  userCard: {
    width: 200,
    height: 60,
    backgroundColor: "rgba(0,0,0,0.51)",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  userIcon: {
    width: 25,
    height: 25,
    marginRight: 10,
  },
  username: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  /* scroll layer */
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: TOP_BAR_HEIGHT + 10, // 👈 leaves space under fixed bar
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  card: {
    height: 100,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.35)",
    marginBottom: 12,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  cardText: {
    color: "#fff",
    fontSize: 16,
  },
  points: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 10,
    fontWeight: "700",
  },
  MainStats: {
    height: 300,
    borderRadius: 14,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
  },
    mainStatsText: {
        fontWeight: "700",
        fontSize: 18,
        color: "#fff",
        bottom: 130,
    }
});