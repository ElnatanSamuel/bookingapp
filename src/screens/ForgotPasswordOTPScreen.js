import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity } from 'react-native';
import { TextInput, Button } from 'react-native-paper';

const ForgotPasswordOTPScreen = ({ navigation }) => {
  const [otp, setOtp] = useState('');
  const [isButtonActive, setIsButtonActive] = useState(false);

  useEffect(() => {
    // Activate button when OTP is a certain length, e.g., 4 digits
    setIsButtonActive(otp.trim().length === 4);
  }, [otp]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Forgot password</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.promptText}>Type a code</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Code"
            placeholderTextColor="#C7C7CD"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={4}
            backgroundColor="#FFFFFF"
            underlineColor="transparent"
            theme={{ colors: { primary: '#281C9D' } }}
          />
          <Button 
            mode="contained" 
            onPress={() => console.log('Resend OTP')}
            style={styles.resendButton}
            labelStyle={styles.resendButtonText}
          >
            Resend
          </Button>
        </View>
        
        <Text style={styles.infoText}>
          We texted you a code to verify your phone number <Text style={styles.phoneNumber}>(+84) 0398829xxx</Text>
        </Text>
        <Text style={styles.infoText}>
          This code will expired 10 minutes after this message. If you don’t get a message.
        </Text>

        <Button
          mode="contained"
          onPress={() => navigation.navigate('ChangePassword')}
          style={[styles.changePasswordButton, isButtonActive && styles.changePasswordButtonActive]}
          labelStyle={[styles.changePasswordButtonText, isButtonActive && styles.changePasswordButtonTextActive]}
          disabled={!isButtonActive}
        >
          Change password
        </Button>
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.changePhoneLink}>Change your phone number</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  promptText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#8A8A8E',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  input: {
    flex: 1,
    height: 56,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginRight: 8,
  },
  resendButton: {
    borderRadius: 12,
    backgroundColor: '#281C9D',
    justifyContent: 'center',
    height: 56,
  },
  resendButtonText: {
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: 'rgba(0, 0, 0, 0.7)',
    marginBottom: 16,
    alignSelf: 'flex-start',
    lineHeight: 20,
  },
  phoneNumber: {
    color: '#281C9D',
    fontFamily: 'Poppins-SemiBold',
  },
  changePasswordButton: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#EAEAF2',
    elevation: 0,
    marginTop: 16,
  },
  changePasswordButtonActive: {
    backgroundColor: '#281C9D',
  },
  changePasswordButtonText: {
    fontSize: 18,
    color: '#B8B5D6',
    fontFamily: 'Poppins-SemiBold',
  },
  changePasswordButtonTextActive: {
    color: '#FFFFFF',
  },
  changePhoneLink: {
    color: '#281C9D',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 24,
  },
});

export default ForgotPasswordOTPScreen;
