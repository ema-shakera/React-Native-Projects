import { View, Text, StyleSheet, Alert } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function TapExample() {
  const tap = Gesture.Tap()
    .runOnJS(true)
    .onEnd(() => {
      Alert.alert("Tapped!");
    });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={tap}>
        <View style={styles.box}>
          <Text style={styles.text}>Tap Me</Text>
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  box: {
    width: 200,
    height: 60,
    backgroundColor: "skyblue",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  text: { fontWeight: "bold" },
});