import { View, Text, StyleSheet, Alert, Dimensions, Platform } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
} from "react-native-reanimated"; // for animated styles

import { scheduleOnRN } from "react-native-worklets"; // to call JS alert from gesture worklet
import Svg, { Path } from "react-native-svg"; // for custom button shape

const { width: SCREEN_WIDTH } = Dimensions.get("window"); // Get screen width for responsive button design

const w = SCREEN_WIDTH;
console.log("Screen width:", w);
const h = 80;
const arcH = 76;
const totalH = h + arcH;
const arcTop = arcH + 2;

const OUTER_PATH = // Pre-built SVG paths (no inline arithmetic in template literals)
  "M 0 " + totalH +
  " L 0 " + arcH +
  " Q " + (w / 2) + " " + (-arcH * 0.55) + " " + w + " " + arcH +
  " L " + w + " " + totalH +
  " Z";

const INNER_PATH = // Pre-built SVG paths (no inline arithmetic in template literals)
  "M 0 " + arcTop +
  " Q " + (w / 2) + " " + (arcH - arcH * 0.85) + " " + w + " " + arcTop +
  " L " + w + " " + totalH +
  " L 0 " + totalH +
  " Z";

export default function LongPress() { // Main component for long press button
  const progress = useSharedValue(0); // Shared value to track long press progress

  const showSuccess = () => {
    Alert.alert("Payment Successful!");
  };

  const longPress = Gesture.LongPress() // Gesture handler for long press
    .minDuration(2000) 
    .onBegin(() => { // Start filling progress on long press begin
      progress.value = withTiming(1, { duration: 2000 }); // Animate progress to 1 over 2 seconds
    })
    .onStart(() => { // Show success alert when long press is recognized
      scheduleOnRN(showSuccess); // Schedule alert on React Native thread from gesture worklet
    }) 
    .onFinalize(() => { // Reset progress when gesture ends
      progress.value = withTiming(0, { duration: 300 }); // Animate progress back to 0
    });

  const animatedFillStyle = useAnimatedStyle(() => ({ // Animated style for the fill mask width based on progress
    width: progress.value * w, // Fill width grows with progress (0 to full button width)
  }));

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}> 
        {/* // Wrap button in gesture detector to handle long press */}
        <View style={{ width: w, height: totalH }}> 
          {/* Container for button and fill layers */}
           {/* Base button shape */}
          <Svg
            width={w} // Full button width
            height={totalH}
            style={StyleSheet.absoluteFill} // Position absolutely to stack layers
            viewBox={"0 0 " + w + " " + totalH} // Set viewBox for SVG scaling
          >
            <Path d={OUTER_PATH} fill="#f3c1d9" />
          </Svg>

          <Animated.View style={[styles.fillMask, animatedFillStyle]} pointerEvents="none"> 
            {/* / Mask to show fill progress, pointerEvents none to allow touches to pass through */}
            <Svg width={w} height={totalH} viewBox={"0 0 " + w + " " + totalH}>
              <Path d={OUTER_PATH} fill="#ff5aa6" />
            </Svg>
          </Animated.View>

          <Svg
            width={w}
            height={totalH}
            style={StyleSheet.absoluteFill}
            viewBox={"0 0 " + w + " " + totalH} 
            // viewBox for scaling, absoluteFill to stack on top of fill mask
            pointerEvents="none"
          >
            <Path d={INNER_PATH} fill="#E2136E" />
          </Svg>

          <View style={[styles.textContainer, { top: arcTop, height: h }]}>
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