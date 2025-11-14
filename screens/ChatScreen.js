// screens/ChatScreen.js
import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { globalStyles } from '../styles/globalStyles';
import { insertMessage, getMessagesBetween, getUserById } from '../database';

export default function ChatScreen({ route, navigation }) {
  const { receiver } = route.params;
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState('');
  const [receiverFresh, setReceiverFresh] = useState(receiver);

  useEffect(() => {
    const load = async () => {
      if (!user || !receiver) return;
      const freshReceiver = await getUserById(receiver.id);
      setReceiverFresh(freshReceiver || receiver);
      const msgs = await getMessagesBetween(user.id, receiver.id);
      setMessages(msgs);
    };
    load();
    const id = setInterval(load, 1000);
    return () => clearInterval(id);
  }, [user, receiver]);

  const send = async () => {
    if (!msg.trim() || !user || !receiver) return;
    await insertMessage(user.id, receiver.id, msg.trim());
    setMsg('');
    const msgs = await getMessagesBetween(user.id, receiver.id);
    setMessages(msgs);
  };


  if (!user) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <View style={[globalStyles.container, { paddingBottom: 8 }]}>
        {/* Header */}
     <View
  style={{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007BFF',
    padding: 12,
  }}
>
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <Ionicons name="arrow-back" size={22} color="#fff" />
  </TouchableOpacity>

  <Image
    source={
      receiverFresh?.profile_uri
        ? { uri: receiverFresh.profile_uri }
        : require('../assets/default-avatar.png')
    }
    style={{
      width: 44,
      height: 44,
      borderRadius: 22,
      marginLeft: 12,
      marginRight: 10,
    }}
  />

  <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff' }}>
    {receiverFresh?.username || receiver.username}
  </Text>
</View>


        {/* Messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{
              alignSelf: item.sender_id === user.id ? 'flex-end' : 'flex-start',
              backgroundColor: item.sender_id === user.id ? '#1e90ff' : '#e6eefc',
              padding: 10,
              marginVertical: 4,
              borderRadius: 10,
              maxWidth: '75%',
            }}>
              <Text style={{ color: item.sender_id === user.id ? '#fff' : '#000' }}>{item.message}</Text>
            </View>
          )}
        />

        {/* Input */}
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <TextInput value={msg} onChangeText={setMsg} placeholder="Type a message..." style={[globalStyles.input, { flex: 1, marginRight: 8 }]} />
          <TouchableOpacity style={globalStyles.button} onPress={send}>
            <Text style={globalStyles.buttonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
