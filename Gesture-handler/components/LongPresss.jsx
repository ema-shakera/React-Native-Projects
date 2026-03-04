import { View, Text, StyleSheet, Alert, Dimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useAnimatedProps,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import Svg, { Path, ClipPath, Defs, Rect } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Button dimensions
const BUTTON_WIDTH = SCREEN_WIDTH;
const BUTTON_HEIGHT = 90;
const ARC_HEIGHT = 36; // how tall the arc protrudes above the flat button top
const TOTAL_HEIGHT = BUTTON_HEIGHT + ARC_HEIGHT;

// Build the SVG path for the combined shape:
// a large-radius arc at the top, then straight sides down, flat bottom
// The arc is an elliptical curve that matches the button's top border-radius appearance
function buildButtonPath(w, h, arcH) {
  // The button top is a large elliptical arc
  // Start bottom-left, go up left side, arc across top, down right side, across bottom
  return `
    M 0 ${h}
    L 0 ${arcH}
    Q ${w / 2} ${-arcH * 0.3} ${w} ${arcH}
    L ${w} ${h}
    Z
  `;
}

function buildFillPath(w, h, arcH, progress) {
  // Same path but only fills left portion based on progress
  // We'll use clipRect on top of full shape
  return buildButtonPath(w, h, arcH);
}

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

export default function LongPress() {
  const progress = useSharedValue(0);

  const showSuccess = () => {
    Alert.alert("✅ Recharge Successful!", "Your mobile has been recharged.");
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

  // Animate the clip rect width
  const animatedClipProps = useAnimatedProps(() => ({
    width: progress.value * BUTTON_WIDTH,
  }));

  const w = BUTTON_WIDTH;
  const h = BUTTON_HEIGHT;
  const arcH = ARC_HEIGHT;
  const totalH = TOTAL_HEIGHT;

  // The combined shape path (button body + arc on top)
  const shapePath = `
    M 0 ${totalH}
    L 0 ${arcH}
    Q ${w / 2} ${-arcH * 0.6} ${w} ${arcH}
    L ${w} ${totalH}
    Z
  `;

  return (
    <View style={styles.container}>
      <GestureDetector gesture={longPress}>
        {/* Wrapper sized to hold arc + button */}
        <View style={{ width: BUTTON_WIDTH, height: totalH }}>
          <Svg
            width={w}
            height={totalH}
            style={StyleSheet.absoluteFill}
            viewBox={`0 0 ${w} ${totalH}`}
          >
            <Defs>
              {/* Clip to show only left portion for fill */}
              <ClipPath id="fillClip">
                <AnimatedRect
                  x={0}
                  y={0}
                  height={totalH}
                  animatedProps={animatedClipProps}
                />
              </ClipPath>
            </Defs>

            {/* Background (light pink track) — full shape */}
            <Path d={shapePath} fill="#f3c1d9" />

            {/* Fill layer — same shape, clipped left-to-right */}
            <Path d={shapePath} fill="#ff5aa6" clipPath="url(#fillClip)" />

            {/* Main button body color overlay — only the lower rectangle part */}
            {/* We redraw the lower rectangle on top so button stays magenta */}
            <Path
              d={`
                M 0 ${arcH + 2}
                Q ${w / 2} ${arcH - arcH * 0.55} ${w} ${arcH + 2}
                L ${w} ${totalH}
                L 0 ${totalH}
                Z
              `}
              fill="#E2136E"
            />

            {/* Fill overlay on button body — same lower shape, clipped */}
            <Path
              d={`
                M 0 ${arcH + 2}
                Q ${w / 2} ${arcH - arcH * 0.55} ${w} ${arcH + 2}
                L ${w} ${totalH}
                L 0 ${totalH}
                Z
              `}
              fill="#ff3d8f"
              clipPath="url(#fillClip)"
            />
          </Svg>

          {/* Text centered in button area (below the arc) */}
          <View
            style={[
              styles.textContainer,
              { top: arcH, height: h },
            ]}
          >
            <Text style={styles.text}>Tap and hold to</Text>
            <Text style={styles.boldText}>Mobile Recharge</Text>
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
    fontSize: 16,
    fontWeight: "400",
  },
  boldText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});
