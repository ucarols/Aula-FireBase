import { StatusBar } from 'expo-status-bar';
import { createUserWithEmailAndPassword, signInAnonymously, User, signOut } from 'firebase/auth';
import { TextInput, Button, StyleSheet, Text, View } from 'react-native';
import { auth } from './fireBaseConfig';
import { useState } from 'react';
 
 
export default function App() {
const [user, setUser] = useState<User>();
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
 
  const doLogin = async () => {
    const {user} = await createUserWithEmailAndPassword(auth, email, password);
    setUser(user);
  };
 
  const doSignOut = async () => {
    await signOut(auth);
    setUser(undefined);
  }
 
  return (
    <View style={styles.container}>
      {!user ? (
        <>
        <TextInput placeholder="Email" onChangeText={setEmail} />
        <TextInput placeholder= "Senha" onChangeText={setPassword} />
        <Button title="Login Anonimo" onPress={doLogin} />
        </>
    ) : (
      <>
      <Text>User ID: {user.uid}</Text>  
      <Button title= "Sair" onPress={doSignOut} />
      </>
    )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
 