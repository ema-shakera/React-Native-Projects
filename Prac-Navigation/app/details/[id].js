import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

const detailsData = {
  1: {
    title: "React Native",
    icon: "logo-react",
    color: "#61DAFB",
    description:
      "React Native is an open-source UI software framework created by Meta Platforms, Inc. It is used to develop applications for Android, iOS, macOS, Windows, and more using the React framework.",
    features: [
      "Cross-platform development",
      "Hot reloading",
      "Native performance",
      "Large community",
    ],
  },
  2: {
    title: "Expo Router",
    icon: "navigate",
    color: "#000020",
    description:
      "Expo Router is a file-based router for React Native and web applications. It allows you to manage navigation between screens in your app using URLs.",
    features: [
      "File-based routing",
      "Deep linking",
      "Type safety",
      "Web support",
    ],
  },
  3: {
    title: "Dark Mode",
    icon: "moon",
    color: "#5856D6",
    description:
      "Dark mode support allows users to switch between light and dark themes. This improves visibility in low-light conditions and can reduce eye strain.",
    features: [
      "Theme context",
      "System preference",
      "Smooth transitions",
      "Consistent styling",
    ],
  },
  4: {
    title: "Navigation",
    icon: "compass",
    color: "#FF9500",
    description:
      "Navigation in React Native apps allows users to move between different screens. Stack and Tab navigators are the most common patterns.",
    features: [
      "Stack navigation",
      "Tab navigation",
      "Modal presentation",
      "Deep linking",
    ],
  },
  p1: {
    title: "E-Commerce App",
    icon: "cart",
    color: "#FF6B6B",
    description:
      "A comprehensive e-commerce solution featuring product catalogs, shopping cart, secure checkout, and order tracking.",
    features: [
      "Product catalog",
      "Shopping cart",
      "Secure payments",
      "Order tracking",
    ],
  },
  p2: {
    title: "Task Manager",
    icon: "checkbox",
    color: "#4ECDC4",
    description:
      "A productivity application designed to help users organize tasks, set reminders, and integrate with calendar services.",
    features: [
      "Task organization",
      "Reminders",
      "Calendar sync",
      "Team collaboration",
    ],
  },
  p3: {
    title: "Social Network",
    icon: "people",
    color: "#45B7D1",
    description:
      "A social networking platform that enables users to connect, share content, and communicate with friends and followers.",
    features: ["User profiles", "News feed", "Messaging", "Media sharing"],
  },
  p4: {
    title: "Fitness Tracker",
    icon: "fitness",
    color: "#96CEB4",
    description:
      "A health and fitness application for tracking workouts, monitoring progress, and achieving fitness goals.",
    features: [
      "Workout tracking",
      "Progress charts",
      "Goal setting",
      "Health metrics",
    ],
  },
};

export default function Details() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme } = useTheme();

  const data = detailsData[id] || {
    title: "Unknown Item",
    icon: "help-circle",
    color: "#8E8E93",
    description: "No details available for this item.",
    features: [],
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Hero Section */}
      <View style={[styles.hero, { backgroundColor: data.color + "15" }]}>
        <View style={[styles.iconContainer, { backgroundColor: data.color }]}>
          <Ionicons name={data.icon} size={48} color="#FFFFFF" />
        </View>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {data.title}
        </Text>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Description
        </Text>
        <Text
          style={[styles.description, { color: theme.colors.textSecondary }]}
        >
          {data.description}
        </Text>
      </View>

      {/* Features */}
      {data.features.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Key Features
          </Text>
          {data.features.map((feature, index) => (
            <View
              key={index}
              style={[
                styles.featureItem,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.featureIcon,
                  { backgroundColor: data.color + "20" },
                ]}
              >
                <Ionicons name="checkmark" size={18} color={data.color} />
              </View>
              <Text style={[styles.featureText, { color: theme.colors.text }]}>
                {feature}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Back Button */}
      <Pressable
        style={[styles.backButton, { backgroundColor: theme.colors.primary }]}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        <Text style={styles.backButtonText}>Go Back</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 30,
  },
  hero: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  featureText: {
    fontSize: 16,
    flex: 1,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
