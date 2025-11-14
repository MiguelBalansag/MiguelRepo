import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  Image,
  Platform,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { getChatUsers, getUnreadCount, updateUserProfilePic } from "./database";

const ChatListScreen = ({ currentUser, onSelectUser, onBack }) => {
  const [users, setUsers] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [profilePic, setProfilePic] = useState(currentUser.profile_pic || null);

  useEffect(() => {
    loadUsers();
    loadUnreadCount();
  }, []);

  const loadUsers = async () => {
    const userList = await getChatUsers(currentUser.id);
    setUsers(userList);
  };

  const loadUnreadCount = async () => {
    const count = await getUnreadCount(currentUser.id);
    setUnreadCount(count);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    await loadUnreadCount();
    setRefreshing(false);
  };

  // ✅ Request permission for camera
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need access to your camera to take a profile picture."
      );
      return false;
    }
    return true;
  };

  // ✅ Capture image using camera and save to SQLite
  const pickImage = async (userId) => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      await updateUserProfilePic(userId, imageUri);
      if (userId === currentUser.id) {
        setProfilePic(imageUri);
      }
      await loadUsers();
    }
  };

  const renderUser = ({ item }) => (
    <View style={styles.userCard}>
      <TouchableOpacity
        style={styles.avatar}
        onPress={() => pickImage(item.id)}
        activeOpacity={0.7}
      >
        {item.profile_pic ? (
          <Image source={{ uri: item.profile_pic }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {item.username.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.userInfo}
        onPress={() => onSelectUser(item)}
        activeOpacity={0.7}
      >
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </TouchableOpacity>

      <Text style={styles.arrow}>›</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>

        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}

        {/* ✅ Profile Picture in upper right */}
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={() => pickImage(currentUser.id)}
          activeOpacity={0.7}
        >
          {profilePic ? (
            <Image source={{ uri: profilePic }} style={styles.profilePic} />
          ) : (
            <View style={styles.profilePlaceholder}>
              <Text style={styles.profileText}>
                {currentUser.username.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ✅ Chat List */}
      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No users available to chat</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#D3D3D3", paddingTop: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    marginBottom: 20,
    backgroundColor: "blue",
    borderBottomWidth: 0,
    borderBottomColor: "transparent",
    borderRadius: 20,
    marginHorizontal: 10,
    shadowColor: "#8B5CF6",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  backButton: { marginRight: 10 },
  backText: { fontSize: 22, color: "#E0E7FF", fontWeight: "600" },
  badge: {
    backgroundColor: "#ADD8E6",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 24,
    alignItems: "center",
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  profileContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#ADD8E6",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginLeft: 10,
  },
  profilePic: {
    width: "100%",
    height: "100%",
    borderRadius: 22.5,
    resizeMode: "cover",
  },
  profilePlaceholder: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  listContent: { padding: 15, paddingTop: 35 },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ADD8E6",
    padding: 15,
    marginBottom: 14,
    borderRadius: 15,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "blue",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
    overflow: "hidden",
  },
  avatarPlaceholder: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: { width: "100%", height: "100%", resizeMode: "cover" },
  avatarText: { color: "white", fontSize: 20, fontWeight: "bold" },
  userInfo: { flex: 1 },
  username: {
    fontSize: 16,
    fontWeight: "600",
    color: "03055B",
    marginBottom: 4,
  },
  email: { fontSize: 14, color: "black" },
  arrow: { fontSize: 24, color: "black" },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 100,
  },
  emptyText: { fontSize: 16, color: "#7C3AED" },
});

export default ChatListScreen;