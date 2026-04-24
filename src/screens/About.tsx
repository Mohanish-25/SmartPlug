import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const GITHUB_URL = "https://github.com/Kapil619/SmartPlug";

const developers = [
  {
    name: "Kapil Badokar",
    email: "kapilbadokar321@gmail.com",
    linkedin: "https://www.linkedin.com/in/kapilbadokar",
  },
  {
    name: "Chinmay Rathod",
    email: "chinmayrathod2003@gmail.com",
    linkedin: "https://www.linkedin.com/in/chinmayy19",
  },
  {
    name: "Mohanish Desale",
    email: "mohanisdesale@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohanish-desale",
  },
];

const About = () => {
  const handleEmailPress = (email: string) => {
    Linking.openURL(`mailto:${email}?subject=EnergyIQ%20App%20Query`);
  };

  const handleLinkPress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Ionicons
          name="flash-outline"
          size={48}
          color="#3E7BFA"
          style={{ marginBottom: 12 }}
        />
        <Text style={styles.title}>EnergyIQ Smart Energy</Text>

        <View style={styles.disclaimerBox}>
          <Ionicons
            name="alert-circle-outline"
            size={20}
            color="#D97706"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.disclaimerText}>
            This app is exclusively designed for use with{" "}
            <Text style={{ fontWeight: "bold" }}>EnergyIQ</Text> devices.
          </Text>
        </View>

        <Text style={styles.text}>
          Monitor and manage your energy consumption in real-time. Explore the
          source code and documentation on GitHub.
        </Text>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => handleLinkPress(GITHUB_URL)}
        >
          <Ionicons
            name="logo-github"
            size={22}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.linkText}>GitHub Repository</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Meet the Developers</Text>

        {developers.map((dev, index) => (
          <View key={index} style={styles.devRow}>
            <Text style={styles.devName}>{dev.name}</Text>
            <View style={styles.iconGroup}>
              <TouchableOpacity
                onPress={() => handleEmailPress(dev.email)}
                style={styles.iconButton}
              >
                <Ionicons name="mail-outline" size={20} color="#3E7BFA" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleLinkPress(dev.linkedin)}
                style={styles.iconButton}
              >
                <Ionicons name="logo-linkedin" size={20} color="#0077B5" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <Text
          style={[
            styles.text,
            { marginTop: 24, fontSize: 13, color: "#888", fontStyle: "italic" },
          ]}
        >
          Empowering your energy choices.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F7F9FC",
    padding: 20,
    paddingVertical: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 16,
    textAlign: "center",
  },
  disclaimerBox: {
    flexDirection: "row",
    backgroundColor: "#FFFBEB",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FEF3C7",
    marginBottom: 16,
    alignItems: "center",
  },
  disclaimerText: {
    fontSize: 14,
    color: "#92400E",
    flex: 1,
    lineHeight: 20,
  },
  text: {
    fontSize: 15,
    color: "#4A5568",
    marginBottom: 20,
    textAlign: "center",
    lineHeight: 22,
  },
  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3E7BFA",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 8,
    width: "100%",
    justifyContent: "center",
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    alignSelf: "stretch",
    marginVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  devRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  devName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4A5568",
  },
  iconGroup: {
    flexDirection: "row",
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
});

export default About;
