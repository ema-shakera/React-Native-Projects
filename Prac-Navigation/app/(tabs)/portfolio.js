import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

export default function Portfolio() {
  const { theme } = useTheme();

  const projects = [
    {
      id: "p1",
      title: "E-Commerce App",
      description:
        "A full-featured shopping application with cart and checkout",
      icon: "cart",
      color: "#FF6B6B",
      tags: ["React Native", "Redux", "Stripe"],
    },
    {
      id: "p2",
      title: "Task Manager",
      description: "Productivity app with calendar integration and reminders",
      icon: "checkbox",
      color: "#4ECDC4",
      tags: ["Expo", "Firebase", "Notifications"],
    },
    {
      id: "p3",
      title: "Social Network",
      description: "Connect with friends, share posts and media",
      icon: "people",
      color: "#45B7D1",
      tags: ["React Native", "GraphQL", "AWS"],
    },
    {
      id: "p4",
      title: "Fitness Tracker",
      description: "Track workouts, set goals and monitor progress",
      icon: "fitness",
      color: "#96CEB4",
      tags: ["Expo", "HealthKit", "Charts"],
    },
  ];

  const stats = [
    { value: "50+", label: "Projects" },
    { value: "100+", label: "Clients" },
    { value: "5", label: "Years" },
    { value: "4.9", label: "Rating" },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Portfolio
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Check out our recent work
      </Text>

      {/* Stats */}
      <View
        style={[
          styles.statsContainer,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        {stats.map((stat, index) => (
          <View key={index} style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.colors.primary }]}>
              {stat.value}
            </Text>
            <Text
              style={[styles.statLabel, { color: theme.colors.textSecondary }]}
            >
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Projects */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Featured Projects
        </Text>
        {projects.map((project) => (
          <Link key={project.id} href={`/details/${project.id}`} asChild>
            <Pressable
              style={[
                styles.projectCard,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.projectIcon,
                  { backgroundColor: project.color + "20" },
                ]}
              >
                <Ionicons name={project.icon} size={28} color={project.color} />
              </View>
              <View style={styles.projectContent}>
                <Text
                  style={[styles.projectTitle, { color: theme.colors.text }]}
                >
                  {project.title}
                </Text>
                <Text
                  style={[
                    styles.projectDescription,
                    { color: theme.colors.textSecondary },
                  ]}
                  numberOfLines={2}
                >
                  {project.description}
                </Text>
                <View style={styles.tagsContainer}>
                  {project.tags.map((tag, idx) => (
                    <View
                      key={idx}
                      style={[
                        styles.tag,
                        { backgroundColor: theme.colors.surface },
                      ]}
                    >
                      <Text
                        style={[
                          styles.tagText,
                          { color: theme.colors.textSecondary },
                        ]}
                      >
                        {tag}
                      </Text>
                    </View>
                  ))}
                </View>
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
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  projectCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  projectIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  projectContent: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
  },
});
