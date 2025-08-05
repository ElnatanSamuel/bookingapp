import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const SignInScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#281C9D" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sign in</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Hello there, sign in to continue</Text>

        <View style={styles.illustrationContainer}>
          <Image source={require('../assets/images/signupillustration.png')} style={styles.illustration} />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#B0B0B0"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#B0B0B0"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotPassword}>Forgot your password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isFormValid ? styles.activeButton : styles.disabledButton]}
          onPress={() => navigation.navigate('Main')}
          disabled={!isFormValid}
        >
          <Text style={[styles.buttonText, isFormValid ? styles.activeButtonText : styles.disabledButtonText]}>Sign In</Text>
        </TouchableOpacity>

        <Image source={require('../assets/icons/fingerprint.png')} style={styles.fingerprint} />

        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpLink}>Sign Up</Text>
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
    top: 2,
    left: 8,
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
    marginBottom: 20,
  },
  illustration: {
    width: width * 0.5,
    height: width * 0.5,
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
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginTop: 16,
  },
  dropdownIcon: {
    position: 'absolute',
    right: 16,
    width: 20,
    height: 20,
  },
  forgotPassword: {
    color: '#9E9E9E',
    alignSelf: 'flex-end',
    marginVertical: 12,
    fontFamily: 'Poppins-Regular',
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
  fingerprint: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: 'rgba(0,0,0, 0.9)',
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  signUpLink: {
    color: '#281C9D',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 5,
  },
});

export default SignInScreen;
