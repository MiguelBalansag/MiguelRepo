// screens/ChatListScreen.js
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { globalStyles } from '../styles/globalStyles';
import { getAllOtherUsers } from '../database';

export default function ChatListScreen({ navigation }) {
  const { user} = useContext(AuthContext);
  const { setUser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      if (!user) return;
      try {
        const all = await getAllOtherUsers(user.id);
        setUsers(all);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, [user]);

  if (!user) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#1e90ff" />
      </View>
    );
  }
const logout = () => {
  setUser(null); // this alone forces RootStack to switch to Login
};
  return (
    <View style={globalStyles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={[globalStyles.title, { fontSize: 20 }]}>Hello, {user.username}</Text>
        <TouchableOpacity onPress={() => { logout(); navigation.replace('Login'); }}>
          <Text style={{ color: 'red', fontWeight: '700' }}>Logout</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color="#1e90ff" />
      ) : users.length === 0 ? (
        <Text style={{ textAlign: 'center', color: '#777' }}>No other users found</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('Chat', { receiver: item })}
              style={globalStyles.listItem}
            >
              <Image source={item.profile_uri ? { uri: item.profile_uri } : require('../assets/default-avatar.png')} style={globalStyles.avatarSmall} />
              <Text style={{ fontSize: 16, color: '#222' }}>{item.username}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
