import { View, Text, StyleSheet, Alert, Dimensions, Platform } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import Svg, { Path } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const w = SCREEN_WIDTH;
const h = 80;
const arcH = 76;
const totalH = h + arcH;

// How many pixels the inner path sits below the outer path (the visible pink rim thickness)
const RIM = 12;

// OUTER PATH — the pink background arc
// Control point is ABOVE the canvas (negative Y) for a wide flat arch
// Left side starts at arcH, right side ends at arcH — SAME HEIGHT on both sides
const OUTER_PATH =
  "M 0 " + totalH +
  " L 0 " + arcH +
  " Q " + (w / 2) + " " + (-arcH * 0.55) + " " + w + " " + arcH +
  " L " + w + " " + totalH +
  " Z";

// INNER PATH — the magenta button arc
// Uses the EXACT SAME control point formula as OUTER, just every Y shifted down by RIM
// Result: identical curve shape, uniform pink rim visible above it across the full width
const INNER_PATH =
  "M 0 " + totalH +
  " L 0 " + (arcH + RIM) +
  " Q " + (w / 2) + " " + (-arcH * 0.55 + RIM) + " " + w + " " + (arcH + RIM) +
  " L " + w + " " + totalH +
  " Z";

export default function LongPress() {
  const progress = useSharedValue(0);

  const showSuccess = () => {
    Alert.alert("Payment Successful!");
  };

  const longPress = Gesture.LongPress()
    .minDuration(2000)
    .onBegin(() => {
      progress.value = withTiming(1, { duration: 2000 });
    })
    .onStart(() => {
      scheduleOnRN(showSuccess);
    })
    .onFinalize(() => {
      progress.value = withTiming(0, { duration: 300 });
    });

  const animatedFillStyle = useAnimatedStyle(() => ({
    width: progress.value * w,
  }));

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}>
        <View style={{ width: w, height: totalH }}>

          {/* Layer 1 — Pink background (full outer arc) */}
          <Svg
            width={w}
            height={totalH}
            style={StyleSheet.absoluteFill}
            viewBox={"0 0 " + w + " " + totalH}
          >
            <Path d={OUTER_PATH} fill="#f3c1d9" />
          </Svg>

          {/* Layer 2 — Pink fill progress (animated width mask) */}
          <Animated.View style={[styles.fillMask, animatedFillStyle]} pointerEvents="none">
            <Svg width={w} height={totalH} viewBox={"0 0 " + w + " " + totalH}>
              <Path d={OUTER_PATH} fill="#ff5aa6" />
            </Svg>
          </Animated.View>

          {/* Layer 3 — Magenta button body (same arc, shifted down by RIM) */}
          <Svg
            width={w}
            height={totalH}
            style={StyleSheet.absoluteFill}
            viewBox={"0 0 " + w + " " + totalH}
            pointerEvents="none"
          >
            <Path d={INNER_PATH} fill="#E2136E" />
          </Svg>

          {/* Text label */}
          <View style={styles.textContainer}>
            <Text style={styles.text}>Tap and hold</Text>
            <Text style={styles.boldText}>To Pay</Text>
          </View>

        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#f3f3f5",
    paddingBottom: Platform.OS === "android" ? 72 : 34,
  },
  textContainer: {
    position: "absolute",
    top: 20,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  fillMask: {
    position: "absolute",
    left: 0,
    top: 0,
    height: totalH,
    overflow: "hidden",
  },
  text: {
    color: "white",
    fontSize: 15,
    fontWeight: "400",
  },
  boldText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});
