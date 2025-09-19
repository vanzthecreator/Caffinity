import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from "react-native";
import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      } else {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#7B4B3A" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Coffee Journal</Text>
      <Text style={styles.subtitle}>Brew, rate, and track your favorite coffees</Text>

      <View style={styles.cardContainer}>
        <Pressable style={styles.card} onPress={() => router.push("/goals")}>
          <Ionicons name="cafe" size={32} color="white" />
          <Text style={styles.cardText}>Your Coffees</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => router.push("/goals/create")}>
          <Ionicons name="add-circle" size={32} color="white" />
          <Text style={styles.cardText}>Add New Coffee</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3EF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4B2E2A",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#7B4B3A",
    marginBottom: 30,
    textAlign: "center",
  },
  cardContainer: {
    width: "100%",
    alignItems: "center",
    gap: 20,
  },
  card: {
    backgroundColor: "#7B4B3A",
    width: "80%",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
