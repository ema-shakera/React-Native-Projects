import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  TextInput,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

export default function Contact() {
  const { theme } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const contactMethods = [
    {
      icon: "mail",
      title: "Email",
      value: "hello@example.com",
      action: () => Linking.openURL("mailto:hello@example.com"),
    },
    {
      icon: "call",
      title: "Phone",
      value: "+1 234 567 890",
      action: () => Linking.openURL("tel:+1234567890"),
    },
    {
      icon: "location",
      title: "Location",
      value: "San Francisco, CA",
      action: () => {},
    },
  ];

  const socialLinks = [
    { icon: "logo-github", url: "https://github.com" },
    { icon: "logo-linkedin", url: "https://linkedin.com" },
    { icon: "logo-twitter", url: "https://twitter.com" },
    { icon: "logo-instagram", url: "https://instagram.com" },
  ];

  const handleSubmit = () => {
    alert("Message sent! (Demo only)");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Get in Touch
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        We'd love to hear from you!
      </Text>

      {/* Contact Methods */}
      <View style={styles.section}>
        {contactMethods.map((method, index) => (
          <Pressable
            key={index}
            style={[
              styles.contactCard,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={method.action}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: theme.colors.primary + "20" },
              ]}
            >
              <Ionicons
                name={method.icon}
                size={22}
                color={theme.colors.primary}
              />
            </View>
            <View style={styles.contactInfo}>
              <Text
                style={[
                  styles.contactTitle,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {method.title}
              </Text>
              <Text style={[styles.contactValue, { color: theme.colors.text }]}>
                {method.value}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ))}
      </View>

      {/* Social Links */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Follow Us
        </Text>
        <View style={styles.socialContainer}>
          {socialLinks.map((social, index) => (
            <Pressable
              key={index}
              style={[
                styles.socialButton,
                { backgroundColor: theme.colors.card },
              ]}
              onPress={() => Linking.openURL(social.url)}
            >
              <Ionicons
                name={social.icon}
                size={26}
                color={theme.colors.primary}
              />
            </Pressable>
          ))}
        </View>
      </View>

      {/* Contact Form */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Send a Message
        </Text>
        <View style={[styles.form, { backgroundColor: theme.colors.surface }]}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder="Your Name"
            placeholderTextColor={theme.colors.textSecondary}
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder="Your Email"
            placeholderTextColor={theme.colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            placeholder="Your Message"
            placeholderTextColor={theme.colors.textSecondary}
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
          />
          <Pressable
            style={[
              styles.submitButton,
              { backgroundColor: theme.colors.primary },
            ]}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Send Message</Text>
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </Pressable>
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
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 14,
  },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 13,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: "500",
  },
  socialContainer: {
    flexDirection: "row",
    gap: 12,
  },
  socialButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
  },
  form: {
    padding: 16,
    borderRadius: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 10,
    gap: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
