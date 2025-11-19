import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

const DeveloperInfoScreen = ({ onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Developer Info</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Developer Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.imageContainer}>
            <Image
              source={require("./assets/images/miguel.jpg")}
              style={styles.developerImage}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.developerName}>Miguel Lourence Balansag</Text>
          <Text style={styles.developerTitle}>Submitted by: </Text>

          <View style={styles.divider} />
          <Text style={styles.developerName}>Jay Ian Camelotes</Text>
          <Text style={styles.developerTitle}>Submitted to: </Text>

          <View style={styles.divider} />

          {/* Personal Information */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>👤 Name:</Text>
              <Text style={styles.infoValue}>Miguel Lourence Balansag</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>🎂 Birthday:</Text>
              <Text style={styles.infoValue}>September 29, 2004</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>📅 Age:</Text>
              <Text style={styles.infoValue}>21 years old</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>📍 Address:</Text>
              <Text style={styles.infoValue}>San Miguel, Bohol, Philippines</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>📧 Email:</Text>
              <Text style={styles.infoValue}>mlourence25@gmail.com</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>📱 Phone:</Text>
              <Text style={styles.infoValue}>+63 915 2123 602</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Skills Section */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Hobbies</Text>

            <View style={styles.skillsContainer}>
              <View style={styles.skillBadge}>
                <Text style={styles.skillText}>Arts & Crafts</Text>
              </View>
              <View style={styles.skillBadge}>
                <Text style={styles.skillText}>Sketching</Text>
              </View>
              <View style={styles.skillBadge}>
                <Text style={styles.skillText}>Drawing</Text>
              </View>
              <View style={styles.skillBadge}>
                <Text style={styles.skillText}>Reading Novels</Text>
              </View>
              <View style={styles.skillBadge}>
                <Text style={styles.skillText}>Online Games</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* About Section */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Bio</Text>
            <Text style={styles.aboutText}>
             A 3rd year college student, studying at Trinidad Municipal College. A average student who just want to chill and relax but end up being stress. Just lazy doing things..... 
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D3D3D3",
    paddingTop: 40,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    marginBottom: 20,
    backgroundColor: "blue",
    borderRadius: 20,
    marginHorizontal: 10,
    shadowColor: "#8B5CF6",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  backButton: {
    flex: 1,
  },
  backText: {
    fontSize: 22,
    color: "#E0E7FF",
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    flex: 2,
    textAlign: "center",
  },
  placeholder: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: "white",
    marginHorizontal: 15,
    borderRadius: 20,
    padding: 25,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  developerImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: "#007AFF",
  },
  developerName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#03055B",
    textAlign: "center",
    marginBottom: 5,
  },
  developerTitle: {
    fontSize: 18,
    color: "#007AFF",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 20,
  },
  infoSection: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#03055B",
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  infoLabel: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: "#03055B",
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  skillBadge: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 5,
  },
  skillText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  aboutText: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    textAlign: "justify",
  },
});

export default DeveloperInfoScreen;