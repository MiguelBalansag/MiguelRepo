// screens/RegisterScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import KeyboardWrapper from '../components/KeyboardWrapper';
import { globalStyles } from '../styles/globalStyles';
import { createUser, getUserByCredentials } from '../database';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(AuthContext);

  const doRegister = async () => {
    if (!username.trim() || !password.trim()) {
      return Alert.alert('Required', 'Please enter username and password.');
    }
    try {
      await createUser(username.trim(), password.trim());
      const u = await getUserByCredentials(username.trim(), password.trim());
      setUser(u);
      navigation.replace('Main');
    } catch (e) {
      Alert.alert('Error', 'Username already exists');
    }
  };

  return (
    <KeyboardWrapper>
      <View style={globalStyles.container}>
        <Text style={globalStyles.title}>Create Account</Text>
        <TextInput style={globalStyles.input} placeholder="Username" value={username} onChangeText={setUsername} />
        <TextInput style={globalStyles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <TouchableOpacity style={globalStyles.button} onPress={doRegister}><Text style={globalStyles.buttonText}>Register</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}><Text style={globalStyles.link}>Already have an account? Login</Text></TouchableOpacity>
      </View>
    </KeyboardWrapper>
  );
}
