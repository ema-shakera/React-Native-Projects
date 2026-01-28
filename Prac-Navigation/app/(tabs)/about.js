import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

export default function About() {
  const { theme } = useTheme();

  const highlights = [
    {
      icon: "code-slash",
      title: "Clean Code",
      description: "Well-structured and maintainable",
    },
    {
      icon: "rocket",
      title: "Fast Performance",
      description: "Optimized for speed",
    },
    {
      icon: "shield-checkmark",
      title: "Secure",
      description: "Built with security in mind",
    },
    {
      icon: "heart",
      title: "User-Friendly",
      description: "Intuitive user experience",
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.heroSection,
          { backgroundColor: theme.colors.primary + "15" },
        ]}
      >
        <View
          style={[
            styles.avatarContainer,
            { backgroundColor: theme.colors.primary },
          ]}
        >
          <Ionicons name="person" size={48} color="#FFFFFF" />
        </View>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          About This App
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          A navigation demo built with Expo Router
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Overview
        </Text>
        <Text
          style={[styles.description, { color: theme.colors.textSecondary }]}
        >
          This application demonstrates various navigation patterns using Expo
          Router, including tab navigation, stack navigation, and modal
          presentations. It also features a complete dark mode implementation
          with theme context.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Highlights
        </Text>
        {highlights.map((item, index) => (
          <View
            key={index}
            style={[
              styles.highlightCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconWrapper,
                { backgroundColor: theme.colors.primary + "20" },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={theme.colors.primary}
              />
            </View>
            <View style={styles.highlightContent}>
              <Text
                style={[styles.highlightTitle, { color: theme.colors.text }]}
              >
                {item.title}
              </Text>
              <Text
                style={[
                  styles.highlightDescription,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Technologies Used
        </Text>
        <View style={styles.techContainer}>
          {["React Native", "Expo", "Expo Router", "TypeScript"].map(
            (tech, index) => (
              <View
                key={index}
                style={[
                  styles.techBadge,
                  { backgroundColor: theme.colors.primary + "20" },
                ]}
              >
                <Text
                  style={[styles.techText, { color: theme.colors.primary }]}
                >
                  {tech}
                </Text>
              </View>
            ),
          )}
        </View>
      </View>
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
  heroSection: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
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
    fontSize: 15,
    lineHeight: 24,
  },
  highlightCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  highlightContent: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  highlightDescription: {
    fontSize: 14,
  },
  techContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  techBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  techText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
