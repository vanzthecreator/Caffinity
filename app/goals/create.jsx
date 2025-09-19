import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  View,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";
import { auth } from "../../firebaseConfig";
import Slider from "@react-native-community/slider";

const Create = () => {
  const [goal, setGoal] = useState("");
  const [coffeeName, setCoffeeName] = useState("");
  const [coffeeType, setCoffeeType] = useState("");
  const [recipe, setRecipe] = useState("");
  const [rating, setRating] = useState(0);

  const { createGoal } = useGoals();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!goal.trim() && !coffeeName.trim()) return;

    await createGoal({
      title: goal,
      coffeeName,
      coffeeType,
      recipe,
      rating,
      progress: 0,
      userId: auth.currentUser.uid,
      createdAt: new Date(),
    });

    setGoal("");
    setCoffeeName("");
    setCoffeeType("");
    setRecipe("");
    setRating(0);

    Keyboard.dismiss();
    router.push("/goals");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>☕ Add Your Favorite Coffee</Text>

        {/* Optional Note */}
        <Text style={styles.label}>Quick Note</Text>
        <TextInput
          style={styles.input}
          placeholder="Add a short note..."
          value={goal}
          onChangeText={setGoal}
        />

        {/* Coffee Name */}
        <Text style={styles.label}>Coffee Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Ethiopian Yirgacheffe"
          value={coffeeName}
          onChangeText={setCoffeeName}
        />

        {/* Coffee Type */}
        <Text style={styles.label}>Coffee Type</Text>
        <TextInput
          style={styles.input}
          placeholder="Latte, Espresso, Cold Brew..."
          value={coffeeType}
          onChangeText={setCoffeeType}
        />

        {/* Recipe */}
        <Text style={styles.label}>Recipe</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="How did you brew it? Add steps here..."
          value={recipe}
          onChangeText={setRecipe}
          multiline
        />

        {/* Rating Slider */}
        <View style={styles.sliderContainer}>
          <Text style={styles.label}>Rating: {rating}/100</Text>
          <Slider
            style={{ width: "100%", height: 40 }}
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={rating}
            onValueChange={setRating}
            minimumTrackTintColor="#A47551"
            maximumTrackTintColor="#ddd"
            thumbTintColor="#7B4B3A"
          />
        </View>

        {/* Save Button */}
        <Pressable onPress={handleSubmit} style={styles.button}>
          <Text style={styles.buttonText}>Save Coffee</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3EF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4B2E2A",
    marginBottom: 20,
    textAlign: "center",
    marginTop: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B2E2A",
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D6CF",
    marginBottom: 10,
  },
  sliderContainer: {
    marginVertical: 20,
    alignItems: "stretch",
  },
  button: {
    backgroundColor: "#7B4B3A",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
