// screens/MyPostsScreen.js
import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { AuthContext } from '../context/AuthContext';
import { globalStyles } from '../styles/globalStyles';
import { insertPost, getPostsByUser } from '../database';

export default function MyPostsScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!user) return;
    load();
  }, [user]);

  const load = async () => {
    const p = await getPostsByUser(user.id);
    setPosts(p);
  };

  const addPost = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission required', 'Please allow gallery access.');
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.9 });
    if (!res.canceled) {
      const uri = res.assets[0].uri;
      await insertPost(user.id, uri);
      load();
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
      <Text style={globalStyles.title}>My Selfie Posts</Text>

      <TouchableOpacity style={globalStyles.button} onPress={addPost}>
        <Text style={globalStyles.buttonText}>Upload Selfie (Gallery)</Text>
      </TouchableOpacity>

      {posts.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 14, color: '#777' }}>No posts yet — add one above</Text>
      ) : (
        <FlatList
          style={{ marginTop: 12 }}
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Image source={{ uri: item.image_uri }} style={{ width: '100%', height: 260, borderRadius: 10, marginBottom: 12 }} />
          )}
        />
      )}
    </View>
  );
}
