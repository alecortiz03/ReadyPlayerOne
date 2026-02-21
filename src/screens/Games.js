import  React, {useRef} from "react";
import EpicGamesIcon from "../../assets/Icons/EpicGamesIcon.png";
import SteamIcon from "../../assets/Icons/SteamIcon.png";
import RiotIcon from "../../assets/Icons/RiotIcon.png";
import CallOfDutyIcon from "../../assets/Icons/CallOfDutyIcon.png";
import BattlenetIcon from "../../assets/Icons/BattleNetIcon.png";
import { Animated, View, Text, StyleSheet, ImageBackground, ScrollView, TouchableOpacity, Image } from "react-native";
export default function Games() {
    const hover = useRef(new Animated.Value(0)).current;

    const hoverIn = () => {
    Animated.spring(hover, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  const hoverOut = () => {
    Animated.spring(hover, {
      toValue: 0,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  const liftStyle = {
    transform: [
      {
        translateY: hover.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -6],
        }),
      },
      {
        scale: hover.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.02],
        }),
      },
    ],
  };

    const testEpicLogin = () => {

  
    
      const url =
        "https://www.epicgames.com/id/authorize" +
        "?client_id=xyza7891MdqCrYDZGKrcIA9xY0tAKA14" +
        "&redirect_uri=http://10.57.8.107:8081" +
        "&response_type=code" +
        "&scope=basic_profile";
    
      Linking.openURL(url);
    };
    const connectEpicAndPrint = async () => {
      const discovery = {
        authorizationEndpoint: "https://www.epicgames.com/id/authorize",
        // not required for getting the code, but good to include for completeness
        tokenEndpoint: "https://api.epicgames.dev/epic/oauth/v1/token",
      };
    
      // Recommended: CSRF protection
      const state = Math.random().toString(36).slice(2);
    
      // ✅ Expo Go / Proxy flow redirect (register THIS exact URL in Epic portal)
      const redirectUri = AuthSession.makeRedirectUri({
        useProxy: true,
        scheme:"readyplayerone",
        projectNameForProxy: "@KVN0303/ReadyPlayerOne",
    
      });
    
      console.log("Redirect URI:", redirectUri);
    
      const request = new AuthSession.AuthRequest({
        clientId: "xyza7891MdqCrYDZGKrcIA9xY0tAKA14",
        redirectUri,
        responseType: AuthSession.ResponseType.Code,
        scopes: ["basic_profile"],
        usePKCE: true,
        state,
      });
    
      // ✅ Do NOT call makeAuthUrlAsync() here.
      // promptAsync() will generate the auth URL and handle the session.
      const result = await request.promptAsync(discovery, { useProxy: true });
    
      console.log("Epic result:", result);
      console.log("redirectUri used:", redirectUri);
    
      if (result.type !== "success") {
        console.log("❌ Epic connect cancelled/failed:", result.type);
        // result.type can be: "cancel" | "dismiss" | "error"
        // If it’s "dismiss", user likely closed the browser or it failed to redirect.
        return;
      }
    
      // ✅ Validate returned state (important)
      if (result.params?.state !== state) {
        console.log("❌ State mismatch — possible CSRF / bad callback");
        console.log("state (sent):", state);
        console.log("state (returned):", result.params?.state);
        return;
      }
    
      console.log("✅ AUTH CODE:", result.params.code);
      console.log("✅ PKCE code_verifier:", request.codeVerifier);
      console.log("✅ state (sent):", state);
      console.log("✅ state (returned):", result.params.state);
    
      // IMPORTANT: send code + codeVerifier + redirectUri to your backend to exchange for tokens
    };

  return (
    <ImageBackground
      source={require("../../assets/PageBackgrounds/DashboardScreen.png")}
      style={styles.container}
        blurRadius={10}
    >
      <ScrollView style={styles.linkAccounts}>
        <View>
        <TouchableOpacity onHoverIn={hoverIn} onHoverOut={hoverOut} style={styles.connectButton} onPress={connectEpicAndPrint}>
            <Image source={EpicGamesIcon} style={styles.EpicGamesIcon} />
          <Text style={styles.epicConnectButtonText}>LINK EPIC GAMES ACCOUNT</Text>
        </TouchableOpacity>
        <TouchableOpacity onHoverIn={hoverIn} onHoverOut={hoverOut} style={styles.connectButton} onPress={connectEpicAndPrint}>
            <Image source={SteamIcon} style={styles.EpicGamesIcon} />
          <Text style={styles.epicConnectButtonText}>LINK STEAM ACCOUNT</Text>
        </TouchableOpacity>
        <TouchableOpacity onHoverIn={hoverIn} onHoverOut={hoverOut} style={styles.connectButton} onPress={connectEpicAndPrint}>
            <Image source={RiotIcon} style={styles.EpicGamesIcon} />
          <Text style={styles.epicConnectButtonText}>LINK RIOT ACCOUNT</Text>
        </TouchableOpacity>
        <TouchableOpacity onHoverIn={hoverIn} onHoverOut={hoverOut} style={styles.connectButton} onPress={connectEpicAndPrint}>
            <Image source={CallOfDutyIcon} style={styles.EpicGamesIcon} />
          <Text style={styles.epicConnectButtonText}>LINK COD ACCOUNT</Text>
        </TouchableOpacity>
        <TouchableOpacity onHoverIn={hoverIn} onHoverOut={hoverOut} style={styles.connectButton} onPress={connectEpicAndPrint}>
            <Image source={BattlenetIcon} style={styles.EpicGamesIcon} />
          <Text style={styles.epicConnectButtonText}>LINK BATTLENET ACCOUNT</Text>
        </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
    linkAccounts: {
    width: "100%",
    padding: 20,
  },
    connectButton: {
    left: 20,
    top: 100,
    width: "90%",
    backgroundColor: "#00000093",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginBottom: 12,
  },
  epicConnectButtonText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    bottom: 28,
    left: 30,
  },
    EpicGamesIcon: {
    width: 50,
    height: 50,
    top: 10
  },
});