import { View, Text, StyleSheet, Alert } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function LongPressExample() {
  const longPress = Gesture.LongPress()
    .minDuration(2000) // hold for 2 seconds
    .runOnJS(true) 
    .onEnd((e, success) => {
      if (success) {
        Alert.alert("Long Press Successful!");
      }
    });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}>
        <View style={styles.button}>
          <Text style={styles.text}>Hold 2 Seconds</Text>
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: {
    width: 220,
    height: 60,
    backgroundColor: "#e2136e",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});