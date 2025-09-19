import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { GoalsProvider } from "../../contexts/GoalsContext";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useRouter } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";

export default function GoalsLayout() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      }
      setChecking(false);
    });
    return unsub;
  }, []);

  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#6f4e37" />
      </View>
    );
  }

  return (
    <PaperProvider>
      <GoalsProvider>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#6f4e37", // coffee brown active
            tabBarInactiveTintColor: "#a9a9a9", // muted grey
            tabBarStyle: {
              backgroundColor: "#fdf6f0", // soft beige background
              borderTopWidth: 1,
              borderTopColor: "#e0d6c3", // subtle line
              height: 65,
              paddingBottom: 8,
              paddingTop: 5,
            },
            tabBarLabelStyle: {
              fontSize: 13,
              fontWeight: "600",
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "My Coffees",
              tabBarIcon: ({ focused, color }) => (
                <Ionicons
                  size={24}
                  name={focused ? "cafe" : "cafe-outline"}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="create"
            options={{
              title: "Add Coffee",
              tabBarIcon: ({ focused, color }) => (
                <Ionicons
                  size={24}
                  name={focused ? "add-circle" : "add-circle-outline"}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="edit/[id]"
            options={{
              href: null, // hidden from tab bar
            }}
          />
        </Tabs>
      </GoalsProvider>
    </PaperProvider>
  );
}
