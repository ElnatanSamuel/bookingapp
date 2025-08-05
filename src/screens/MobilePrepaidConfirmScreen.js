import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';

const MobilePrepaidConfirmScreen = ({ navigation, route }) => {
  const { from, to, amount } = route.params;
  const [otp, setOtp] = useState('');

  const isConfirmDisabled = otp.length < 4;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.infoText}>Confirm transaction information</Text>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>From</Text>
          <TextInput style={styles.input} value={from} editable={false} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>To</Text>
          <TextInput style={styles.input} value={to} editable={false} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Amount</Text>
          <TextInput style={styles.input} value={amount} editable={false} />
        </View>

        <View style={styles.otpContainer}>
          <Text style={styles.label}>Get OTP to verify transaction</Text>
          <View style={styles.otpInputContainer}>
            <TextInput
              style={styles.otpInput}
              placeholder="OTP"
              placeholderTextColor="#BDBDBD"
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              maxLength={4}
            />
            <TouchableOpacity style={styles.getOtpButton}>
              <Text style={styles.getOtpButtonText}>Get OTP</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={[styles.confirmButton, isConfirmDisabled && styles.disabledButton]} disabled={isConfirmDisabled} onPress={() => navigation.navigate('MobilePrepaidSuccess')}>
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingVertical: 12,
    gap: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    tintColor: '#000000',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#000000',
    top: 3,
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  infoText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#8A8A8E',
    marginBottom: 24,
  },
  infoContainer: {
    marginBottom: 24,
  },
  label: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#8A8A8E',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#333',
    backgroundColor: '#F4F5F9',
  },
  otpContainer: {
    marginBottom: 48,
  },
  otpInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  otpInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#333',
  },
  getOtpButton: {
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginLeft: 16,
  },
  getOtpButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  confirmButton: {
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#E0E0E0',
  },
  confirmButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
});

export default MobilePrepaidConfirmScreen;
