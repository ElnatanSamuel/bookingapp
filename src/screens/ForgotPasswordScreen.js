import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity, Dimensions } from 'react-native';
import { TextInput, Button } from 'react-native-paper';

const { width } = Dimensions.get('window');

const ForgotPasswordScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isButtonActive, setIsButtonActive] = useState(false);

  useEffect(() => {
    setIsButtonActive(phoneNumber.trim() !== '');
  }, [phoneNumber]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Forgot password</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.card}>
        <Text style={styles.promptText}>Type your phone number</Text>
        <TextInput
          style={styles.input}
          placeholder="(+84)"
          placeholderTextColor="#C7C7CD"
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          backgroundColor="#FFFFFF"
          underlineColor="transparent"
          theme={{ colors: { primary: '#281C9D' } }}
        />
        <Text style={styles.infoText}>We texted you a code to verify your phone number</Text>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('ForgotPasswordOTP')}
          style={styles.sendButton}
          labelStyle={[styles.sendButtonText, isButtonActive && styles.sendButtonTextActive]}
          disabled={!isButtonActive}
          buttonColor={isButtonActive ? '#281C9D' : '#EAEAF2'}
        >
          Send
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
    paddingTop: 32,
    paddingBottom: 32,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: {
      width: 0,
      height: -5,
    },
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
  infoText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: 'rgba(0, 0, 0, 0.7)',
    marginBottom: 32,
    alignSelf: 'flex-start',
  },
  sendButton: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 12,
    elevation: 0,
  },
  
  sendButtonText: {
    fontSize: 18,
    color: '#B8B5D6',
    fontFamily: 'Poppins-SemiBold',
  },
  sendButtonTextActive: {
    color: '#FFFFFF',
  },
});

export default ForgotPasswordScreen;
