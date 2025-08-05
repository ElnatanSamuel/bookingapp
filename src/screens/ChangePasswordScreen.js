import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity } from 'react-native';
import { TextInput, Button } from 'react-native-paper';

const ChangePasswordScreen = ({ navigation }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isButtonActive, setIsButtonActive] = useState(false);

  useEffect(() => {
    const isPasswordsMatching = password === confirmPassword;
    const arePasswordsNotEmpty = password.trim() !== '' && confirmPassword.trim() !== '';
    setIsButtonActive(isPasswordsMatching && arePasswordsNotEmpty);
  }, [password, confirmPassword]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change password</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.promptText}>Type your new password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry={!isPasswordVisible}
          value={password}
          onChangeText={setPassword}
          placeholder="************"
          placeholderTextColor="#C7C7CD"
          backgroundColor="#FFFFFF"
          underlineColor="transparent"
          theme={{ colors: { primary: '#281C9D' } }}
        />

        <Text style={styles.promptText}>Confirm password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry={!isConfirmPasswordVisible}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="************"
          placeholderTextColor="#C7C7CD"
          backgroundColor="#FFFFFF"
          underlineColor="transparent"
          theme={{ colors: { primary: '#281C9D' } }}
        />

        <Button
          mode="contained"
          onPress={() => navigation.navigate('PasswordChanged')}
          style={styles.button}
          labelStyle={styles.buttonText}
          disabled={!isButtonActive}
          buttonColor={isButtonActive ? '#281C9D' : '#EAEAF2'}
        >
          Change password
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 8,
  },
  backArrowImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: '#000000',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#000000',
    marginLeft: 10,
    top: 2
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 32,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  promptText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 56,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 24,
  },
  eyeIcon: {
    width: 10,
    height: 10,
  },
  button: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 12,
    elevation: 0,
    marginTop: 16,
  },
  buttonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default ChangePasswordScreen;
