import { createContext, useContext, useState, useMemo } from "react";
import { useColorScheme } from "react-native";

const ThemeContext = createContext();

export const lightTheme = {
  dark: false,
  colors: {
    background: "#FFFFFF",
    surface: "#F8F9FA",
    card: "#FFFFFF",
    text: "#1A1A1A",
    textSecondary: "#666666",
    primary: "#007AFF",
    border: "#E5E5E5",
    tabBar: "#FFFFFF",
    tabBarInactive: "#8E8E93",
    headerBackground: "#FFFFFF",
    link: "#007AFF",
    error: "#FF3B30",
    success: "#34C759",
  },
};

export const darkTheme = {
  dark: true,
  colors: {
    background: "#000000",
    surface: "#1C1C1E",
    card: "#2C2C2E",
    text: "#FFFFFF",
    textSecondary: "#ABABAB",
    primary: "#0A84FF",
    border: "#38383A",
    tabBar: "#1C1C1E",
    tabBarInactive: "#636366",
    headerBackground: "#1C1C1E",
    link: "#0A84FF",
    error: "#FF453A",
    success: "#30D158",
  },
};

export function ThemeProvider({ children }) {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === "dark");

  const theme = useMemo(
    () => (isDarkMode ? darkTheme : lightTheme),
    [isDarkMode],
  );

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const value = useMemo(
    () => ({
      theme,
      isDarkMode,
      toggleTheme,
    }),
    [theme, isDarkMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
