// screens/LoginScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import KeyboardWrapper from '../components/KeyboardWrapper';
import { globalStyles } from '../styles/globalStyles';
import { getUserByCredentials } from '../database';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(AuthContext);

  const doLogin = async () => {
    if (!username.trim() || !password.trim()) {
      return Alert.alert('Required', 'Please enter username and password.');
    }
    const u = await getUserByCredentials(username.trim(), password.trim());
    if (u) {
      setUser(u);
      navigation.replace('Main');
    } else {
      Alert.alert('Login failed', 'Invalid username or password');
    }
  };

  return (
    <KeyboardWrapper>
      <View style={globalStyles.container}>
        <Text style={globalStyles.title}>Welcome Back</Text>
        <TextInput style={globalStyles.input} placeholder="Username" value={username} onChangeText={setUsername} />
        <TextInput style={globalStyles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <TouchableOpacity style={globalStyles.button} onPress={doLogin}><Text style={globalStyles.buttonText}>Login</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}><Text style={globalStyles.link}>Create account</Text></TouchableOpacity>
      </View>
    </KeyboardWrapper>
  );
}
