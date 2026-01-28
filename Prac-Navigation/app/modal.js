import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

export default function Modal() {
  const router = useRouter();
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <View style={styles.headerContent}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Quick Settings
          </Text>
          <Text
            style={[styles.subtitle, { color: theme.colors.textSecondary }]}
          >
            Modal presentation example
          </Text>
        </View>
        <Pressable
          style={[
            styles.closeButton,
            { backgroundColor: theme.colors.surface },
          ]}
          onPress={() => router.back()}
        >
          <Ionicons name="close" size={20} color={theme.colors.text} />
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Theme Section */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            Theme
          </Text>
          <View
            style={[
              styles.optionsCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Pressable
              style={[
                styles.themeOption,
                !isDarkMode && { backgroundColor: theme.colors.primary + "15" },
              ]}
              onPress={() => isDarkMode && toggleTheme()}
            >
              <Ionicons
                name="sunny"
                size={24}
                color={
                  !isDarkMode
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.themeOptionText,
                  {
                    color: !isDarkMode
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                  },
                ]}
              >
                Light
              </Text>
              {!isDarkMode && (
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.primary}
                />
              )}
            </Pressable>
            <View
              style={[
                styles.separator,
                { backgroundColor: theme.colors.border },
              ]}
            />
            <Pressable
              style={[
                styles.themeOption,
                isDarkMode && { backgroundColor: theme.colors.primary + "15" },
              ]}
              onPress={() => !isDarkMode && toggleTheme()}
            >
              <Ionicons
                name="moon"
                size={24}
                color={
                  isDarkMode ? theme.colors.primary : theme.colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.themeOptionText,
                  {
                    color: isDarkMode
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                  },
                ]}
              >
                Dark
              </Text>
              {isDarkMode && (
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.primary}
                />
              )}
            </Pressable>
          </View>
        </View>

        {/* Quick Options */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            Options
          </Text>
          <View
            style={[
              styles.optionsCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View style={styles.optionRow}>
              <View style={styles.optionInfo}>
                <Ionicons
                  name="refresh"
                  size={20}
                  color={theme.colors.primary}
                />
                <Text
                  style={[styles.optionLabel, { color: theme.colors.text }]}
                >
                  Auto Update
                </Text>
              </View>
              <Switch
                value={autoUpdate}
                onValueChange={setAutoUpdate}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primary,
                }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View
              style={[
                styles.separator,
                { backgroundColor: theme.colors.border },
              ]}
            />
            <View style={styles.optionRow}>
              <View style={styles.optionInfo}>
                <Ionicons
                  name="analytics"
                  size={20}
                  color={theme.colors.primary}
                />
                <Text
                  style={[styles.optionLabel, { color: theme.colors.text }]}
                >
                  Analytics
                </Text>
              </View>
              <Switch
                value={analytics}
                onValueChange={setAnalytics}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primary,
                }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* Info */}
        <View
          style={[styles.infoBox, { backgroundColor: theme.colors.surface }]}
        >
          <Ionicons
            name="information-circle"
            size={20}
            color={theme.colors.primary}
          />
          <Text
            style={[styles.infoText, { color: theme.colors.textSecondary }]}
          >
            This is a modal screen. It slides up from the bottom and can be
            dismissed by swiping down or pressing the close button.
          </Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
        <Pressable
          style={[
            styles.footerButton,
            { backgroundColor: theme.colors.surface },
          ]}
          onPress={() => router.back()}
        >
          <Text style={[styles.footerButtonText, { color: theme.colors.text }]}>
            Cancel
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.footerButton,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={() => router.back()}
        >
          <Text style={[styles.footerButtonText, { color: "#FFFFFF" }]}>
            Done
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 10,
    marginLeft: 4,
  },
  optionsCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  themeOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  themeOptionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  optionInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionLabel: {
    fontSize: 16,
  },
  separator: {
    height: 1,
    marginLeft: 16,
  },
  infoBox: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
  },
  footerButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  footerButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
