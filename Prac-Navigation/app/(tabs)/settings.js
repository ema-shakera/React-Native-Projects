import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Pressable,
} from "react-native";
import { Link } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

export default function Settings() {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [haptics, setHaptics] = useState(true);

  const settingsGroups = [
    {
      title: "Appearance",
      items: [
        {
          icon: "moon",
          label: "Dark Mode",
          type: "switch",
          value: isDarkMode,
          onToggle: toggleTheme,
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: "notifications",
          label: "Push Notifications",
          type: "switch",
          value: notifications,
          onToggle: setNotifications,
        },
        {
          icon: "phone-portrait",
          label: "Haptic Feedback",
          type: "switch",
          value: haptics,
          onToggle: setHaptics,
        },
      ],
    },
    {
      title: "General",
      items: [
        {
          icon: "language",
          label: "Language",
          type: "link",
          value: "English",
        },
        {
          icon: "location",
          label: "Region",
          type: "link",
          value: "United States",
        },
      ],
    },
    {
      title: "About",
      items: [
        {
          icon: "information-circle",
          label: "App Version",
          type: "info",
          value: "1.0.0",
        },
        {
          icon: "document-text",
          label: "Privacy Policy",
          type: "link",
        },
        {
          icon: "shield-checkmark",
          label: "Terms of Service",
          type: "link",
        },
        {
          icon: "help-circle",
          label: "Help & Support",
          type: "link",
        },
      ],
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>

      {settingsGroups.map((group, groupIndex) => (
        <View key={groupIndex} style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {group.title}
          </Text>
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            {group.items.map((item, itemIndex) => (
              <View key={itemIndex}>
                <Pressable
                  style={styles.settingItem}
                  disabled={item.type === "switch" || item.type === "info"}
                >
                  <View
                    style={[
                      styles.iconWrapper,
                      { backgroundColor: theme.colors.primary + "20" },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={18}
                      color={theme.colors.primary}
                    />
                  </View>
                  <Text
                    style={[styles.settingLabel, { color: theme.colors.text }]}
                  >
                    {item.label}
                  </Text>
                  {item.type === "switch" && (
                    <Switch
                      value={item.value}
                      onValueChange={item.onToggle}
                      trackColor={{
                        false: theme.colors.border,
                        true: theme.colors.primary,
                      }}
                      thumbColor="#FFFFFF"
                    />
                  )}
                  {item.type === "link" && (
                    <View style={styles.linkContent}>
                      {item.value && (
                        <Text
                          style={[
                            styles.settingValue,
                            { color: theme.colors.textSecondary },
                          ]}
                        >
                          {item.value}
                        </Text>
                      )}
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary}
                      />
                    </View>
                  )}
                  {item.type === "info" && (
                    <Text
                      style={[
                        styles.settingValue,
                        { color: theme.colors.textSecondary },
                      ]}
                    >
                      {item.value}
                    </Text>
                  )}
                </Pressable>
                {itemIndex < group.items.length - 1 && (
                  <View
                    style={[
                      styles.separator,
                      { backgroundColor: theme.colors.border },
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* Open Modal Button */}
      <Link href="/modal" asChild>
        <Pressable
          style={[
            styles.modalButton,
            { backgroundColor: theme.colors.primary },
          ]}
        >
          <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
          <Text style={styles.modalButtonText}>Open Settings Modal</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
  },
  settingValue: {
    fontSize: 15,
  },
  linkContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  separator: {
    height: 1,
    marginLeft: 58,
  },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 10,
  },
  modalButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
