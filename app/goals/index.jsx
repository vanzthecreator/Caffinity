import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { signOut } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { useRouter } from "expo-router";
import * as Progress from "react-native-progress";
import { Menu, IconButton } from "react-native-paper";

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [menuVisible, setMenuVisible] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "goals"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setGoals(list);
    });

    return unsubscribe;
  }, []);

  const handleDelete = (id) => {
    Alert.alert(
      "Delete Coffee",
      "Are you sure you want to delete this coffee entry?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const docRef = doc(db, "goals", id);
              await deleteDoc(docRef);
              console.log("Coffee deleted:", id);
            } catch (error) {
              console.log("Error deleting coffee:", error);
            }
          },
        },
      ]
    );
  };

  const toggleExpand = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>☕ Your Coffee List</Text>

      <FlatList
        data={goals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.goalItem}>
            {/* Coffee title + menu */}
            <View style={styles.headerRow}>
              <Text style={styles.goalText}>
                {item.coffeeName || item.title || "Untitled Coffee"}
              </Text>

              <Menu
                visible={menuVisible === item.id}
                onDismiss={() => setMenuVisible(null)}
                anchor={
                  <IconButton
                    icon="dots-vertical"
                    size={20}
                    onPress={() =>
                      setMenuVisible(menuVisible === item.id ? null : item.id)
                    }
                  />
                }
              >
                <Menu.Item
                  onPress={() => {
                    setMenuVisible(null);
                    router.push(`/goals/edit/${item.id}`);
                  }}
                  title="Edit"
                  leadingIcon="pencil"
                />
                <Menu.Item
                  onPress={() => {
                    setMenuVisible(null);
                    handleDelete(item.id);
                  }}
                  title="Delete"
                  leadingIcon="delete"
                />
              </Menu>
            </View>

            {/* Progress */}
            <Text style={styles.progressText}>
              Brew Progress: {item.progress ?? 0}%
            </Text>

            {/* Toggle details */}
            <Pressable
              onPress={() => toggleExpand(item.id)}
              style={styles.showButton}
            >
              <Text style={styles.showButtonText}>
                {expanded[item.id] ? "Hide Details" : "Show Details"}
              </Text>
            </Pressable>

            {/* Expanded details */}
            {expanded[item.id] && (
              <View style={styles.detailsBox}>
                <Text style={styles.detailsTitle}>Coffee Details</Text>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Type</Text>
                  <Text style={styles.detailValue}>
                    {item.coffeeType || "N/A"}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Recipe</Text>
                  <Text style={styles.detailValue}>{item.recipe || "N/A"}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Rating</Text>
                  <View style={{ flex: 1 }}>
                    <Progress.Bar
                      progress={(item.rating || 0) / 100}
                      width={200}
                      height={12}
                      color="#A47551"
                      unfilledColor="#E5D8CF"
                      borderWidth={0}
                      style={{ marginTop: 4 }}
                    />
                    <Text style={styles.ratingLabel}>
                      {item.rating || 0}/100
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No coffees yet. Add one!</Text>
        }
      />

      <Pressable style={styles.logoutButton} onPress={() => signOut(auth)}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Goals;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3EF",
    paddingTop: 30,
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#4B2E2A",
  },
  goalItem: {
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: "#FFFDF9",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalText: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    color: "#4B2E2A",
  },
  progressText: {
    fontSize: 14,
    color: "#6B4F4F",
    marginTop: 6,
  },
  showButton: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    backgroundColor: "#7B4B3A",
  },
  showButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  detailsBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#FAFAF8",
    borderRadius: 10,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#4B2E2A",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B4F4F",
    width: 80,
  },
  detailValue: {
    fontSize: 14,
    flex: 1,
    color: "#333",
  },
  ratingLabel: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontStyle: "italic",
    color: "#888",
  },
  logoutButton: {
    backgroundColor: "#B94E48",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    margin: 20,
  },
  logoutText: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
});
