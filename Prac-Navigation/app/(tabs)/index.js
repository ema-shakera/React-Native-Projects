import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

export default function Home() {
  const { theme } = useTheme();

  const features = [
    {
      id: "1",
      title: "React Native",
      icon: "logo-react",
      description: "Build native apps",
    },
    {
      id: "2",
      title: "Expo Router",
      icon: "navigate",
      description: "File-based routing",
    },
    { id: "3", title: "Dark Mode", icon: "moon", description: "Theme support" },
    {
      id: "4",
      title: "Navigation",
      icon: "compass",
      description: "Stack & Tabs",
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Welcome! 👋
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Explore the navigation demo app
        </Text>
      </View>

      <View style={styles.featuresContainer}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Features
        </Text>
        {features.map((feature) => (
          <Link key={feature.id} href={`/details/${feature.id}`} asChild>
            <Pressable
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: theme.colors.primary + "20" },
                ]}
              >
                <Ionicons
                  name={feature.icon}
                  size={24}
                  color={theme.colors.primary}
                />
              </View>
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                  {feature.title}
                </Text>
                <Text
                  style={[
                    styles.cardDescription,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {feature.description}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={theme.colors.textSecondary}
              />
            </Pressable>
          </Link>
        ))}
      </View>

      <View style={styles.quickLinks}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Quick Links
        </Text>
        <View style={styles.linksRow}>
          <Link href="/about" asChild>
            <Pressable
              style={[
                styles.linkButton,
                { backgroundColor: theme.colors.primary },
              ]}
            >
              <Text style={styles.linkButtonText}>About</Text>
            </Pressable>
          </Link>
          <Link href="/contact" asChild>
            <Pressable
              style={[
                styles.linkButton,
                { backgroundColor: theme.colors.success },
              ]}
            >
              <Text style={styles.linkButtonText}>Contact</Text>
            </Pressable>
          </Link>
          <Link href="/modal" asChild>
            <Pressable
              style={[
                styles.linkButton,
                { backgroundColor: theme.colors.error },
              ]}
            >
              <Text style={styles.linkButtonText}>Modal</Text>
            </Pressable>
          </Link>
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
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  featuresContainer: {
    marginBottom: 30,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
  },
  quickLinks: {
    marginBottom: 20,
  },
  linksRow: {
    flexDirection: "row",
    gap: 12,
  },
  linkButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  linkButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
