// screens/ProfileScreen.js
import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { AuthContext } from '../context/AuthContext';
import { globalStyles } from '../styles/globalStyles';
import { getUserById, updateProfileUri } from '../database'; // functions from database.js

export default function ProfileScreen({ navigation }) {
  const { user, setUser, logout } = useContext(AuthContext);
  const [profileUri, setProfileUri] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const fresh = await getUserById(user.id);
      if (fresh?.profile_uri) {
        setProfileUri(fresh.profile_uri);
        // keep context user in sync
        setUser(fresh);
      }
    };
    load();
  }, [user]);

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow gallery access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      await updateProfileUri(user.id, uri);
      setProfileUri(uri);
      // update context user fields
      const refreshed = await getUserById(user.id);
      setUser(refreshed);
      Alert.alert('Profile updated');
    }
  };

  if (!user) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>My Profile</Text>

      <TouchableOpacity onPress={pickFromGallery}>
        <Image
          source={profileUri ? { uri: profileUri } : require('../assets/default-avatar.png')}
          style={globalStyles.avatarLarge}
        />
      </TouchableOpacity>

      <Text style={{ textAlign: 'center', color: '#444', marginBottom: 12 }}>{user.username}</Text>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.navigate('MyPosts')}
      >
        <Text style={globalStyles.buttonText}>My Selfie Posts</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: 'red', marginTop: 12 }]}
        onPress={() => {
          logout();
          navigation.replace('Login');
        }}
      >
        <Text style={globalStyles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
