import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveSession = async ({ token, user }) => {
  await AsyncStorage.setItem("token", token);
  await AsyncStorage.setItem("user", JSON.stringify(user));
};

export const getToken = async () => AsyncStorage.getItem("token");

export const getUser = async () => {
  const raw = await AsyncStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
};

export const clearSession = async () => {
  await AsyncStorage.multiRemove(["token", "user"]);
};
export async function getSession() {
  try {
    const token = await getToken();
    const user = await getUser();

    if (!token) {
      return null;
    }

    return {
      token,
      user
    };
  } catch (e) {
    console.log("getSession error:", e);
    return null;
  }
}