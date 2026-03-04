import { View, Text, StyleSheet, Alert, Dimensions, Platform } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedProps,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import Svg, { Path, ClipPath, Defs, Rect } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const w = SCREEN_WIDTH;
const h = 80;           // button body height
const arcH = 76;        // arc protrusion above button
const totalH = h + arcH;
const arcTop = arcH + 2; // top of button body, just below arc (with small gap to prevent fill bleed)

// Pre-built SVG paths (no inline arithmetic in template literals)
const OUTER_PATH =
  "M 0 " + totalH + // Start bottom-left, go up left side, arc across top, down right side, across bottom
  " L 0 " + arcH + // Up left side to arc start
  " Q " + (w / 2) + " " + (-arcH * 0.5) + " " + w + " " + arcH +
  " L " + w + " " + totalH +
  " Z";

const INNER_PATH =
  "M 0 " + arcTop +
  " Q " + (w / 2) + " " + (arcH - arcH * 0.85) + " " + w + " " + arcTop +
  " L " + w + " " + totalH +
  " L 0 " + totalH +
  " Z";

const AnimatedRect = Animated.createAnimatedComponent(Rect);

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

  const animatedClipProps = useAnimatedProps(() => ({
    width: progress.value * w,
  }));

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}>
        <View style={{ width: w, height: totalH }}>
          <Svg
            width={w}
            height={totalH}
            style={StyleSheet.absoluteFill}
            viewBox={"0 0 " + w + " " + totalH}
          >
            <Defs>
              <ClipPath id="fillClip" clipPathUnits="userSpaceOnUse">
                <AnimatedRect
                  x={0}
                  y={0}
                  width={0}
                  height={totalH}
                  animatedProps={animatedClipProps}
                />
              </ClipPath>
            </Defs>

            {/* 1. Light pink background — full arc shape */}
            <Path d={OUTER_PATH} fill="#f3c1d9" />

            {/* 2. Hot pink progress fill — clipped left→right */}
            <Path d={OUTER_PATH} fill="#ff5aa6" clipPath="url(#fillClip)" />

            {/* 3. Magenta button body */}
            <Path d={INNER_PATH} fill="#E2136E" />
          </Svg>

          {/* Text centred inside button body */}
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
    // Clear Android nav bar (~56dp) + breathing room
    paddingBottom: Platform.OS === "android" ? 72 : 34,
  },
  textContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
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
