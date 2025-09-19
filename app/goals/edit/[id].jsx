import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  ScrollView,
} from "react-native";
import Slider from "@react-native-community/slider";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";

const EditCoffee = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [coffeeName, setCoffeeName] = useState("");
  const [coffeeType, setCoffeeType] = useState("");
  const [recipe, setRecipe] = useState("");
  const [rating, setRating] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch coffee data
  useEffect(() => {
    const fetchCoffee = async () => {
      try {
        const docRef = doc(db, "goals", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setCoffeeName(data.coffeeName || data.title || "");
          setCoffeeType(data.coffeeType || "");
          setRecipe(data.recipe || "");
          setRating(Number(data.rating) || 0);
          setProgress(Number(data.progress) || 0);
        }
      } catch (error) {
        console.log("Error fetching coffee:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoffee();
  }, [id]);

  const handleUpdate = async () => {
    try {
      const docRef = doc(db, "goals", id);
      await updateDoc(docRef, {
        coffeeName,
        coffeeType,
        recipe,
        rating,
        progress,
      });
      Keyboard.dismiss();
      router.push("/goals");
    } catch (error) {
      console.log("Error updating coffee:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6f4e37" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>☕ Edit Coffee Entry</Text>

      <TextInput
        style={styles.input}
        placeholder="Coffee Name"
        value={coffeeName}
        onChangeText={setCoffeeName}
      />

      <TextInput
        style={styles.input}
        placeholder="Coffee Type (e.g. Espresso, Latte)"
        value={coffeeType}
        onChangeText={setCoffeeType}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Recipe / Notes"
        value={recipe}
        onChangeText={setRecipe}
        multiline
      />

      {/* Rating slider */}
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>⭐ Rating: {rating}/100</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={rating}
          minimumTrackTintColor="#6f4e37"
          maximumTrackTintColor="#d3c4a5"
          thumbTintColor="#6f4e37"
          onValueChange={(val) => setRating(val)}
        />
      </View>

      {/* Progress slider */}
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>📈 Brew Progress: {progress}%</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={progress}
          minimumTrackTintColor="#6f4e37"
          maximumTrackTintColor="#d3c4a5"
          thumbTintColor="#6f4e37"
          onValueChange={(val) => setProgress(val)}
        />
      </View>

      <Pressable onPress={handleUpdate} style={styles.button}>
        <Text style={styles.buttonText}>Update Coffee</Text>
      </Pressable>
    </ScrollView>
  );
};

export default EditCoffee;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fdf6f0", // soft beige background
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#6f4e37", // coffee brown
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  sliderContainer: {
    width: "100%",
    marginVertical: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: "#4b3832",
    fontWeight: "500",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  button: {
    marginTop: 25,
    padding: 16,
    backgroundColor: "#6f4e37", // rich coffee color
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fdf6f0",
  },
});
