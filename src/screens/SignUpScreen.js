import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const SignUpScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checked, setChecked] = useState(false);

  const isFormValid = name.trim() !== '' && email.trim() !== '' && password.trim() !== '' && checked;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#281C9D" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sign up</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to us,</Text>
        <Text style={styles.subtitle}>Hello there, create New account</Text>

        <View style={styles.illustrationContainer}>
          <Image source={require('../assets/images/signupillustration.png')} style={styles.illustration} />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#B0B0B0"
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#B0B0B0"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#B0B0B0"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.checkboxContainer}>
          <TouchableOpacity onPress={() => setChecked(!checked)} style={styles.checkbox}>
            {checked && <View style={styles.checked} />}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>By creating an account you agree to our <Text style={styles.link}>Term and Conditions</Text></Text>
        </View>

        <TouchableOpacity
          style={[styles.button, isFormValid ? styles.activeButton : styles.disabledButton]}
          onPress={() => navigation.navigate('Main')}
          disabled={!isFormValid}
        >
          <Text style={[styles.buttonText, isFormValid ? styles.activeButtonText : styles.disabledButtonText]}>Sign up</Text>
        </TouchableOpacity>

        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#281C9D',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrowImage: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#281C9D',
    alignSelf: 'flex-start',
    fontFamily: 'Poppins-SemiBold',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(0,0,0, 0.7)',
    alignSelf: 'flex-start',
    marginBottom: 20,
    fontFamily: 'Poppins-Regular',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  illustration: {
    width: width * 0.4,
    height: width * 0.4,
    resizeMode: 'contain',
  },
  input: {
    width: '100%',
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#000',
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#281C9D',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#281C9D',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#9E9E9E',
    fontFamily: 'Poppins-Regular',
    flexShrink: 1,
  },
  link: {
    color: '#281C9D',
    fontFamily: 'Poppins-SemiBold',
  },
  button: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#EAEAF2',
  },
  activeButton: {
    backgroundColor: '#281C9D',
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
  },
  disabledButtonText: {
    color: '#B8B5D6',
  },
  activeButtonText: {
    color: '#FFFFFF',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 32,
  },
  signInText: {
    color: 'rgba(0,0,0, 0.9)',
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  signInLink: {
    color: '#281C9D',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 5,
  },
});

export default SignUpScreen;
