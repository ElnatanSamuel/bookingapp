import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ConfirmScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { name, cardNumber, amount, content } = route.params;
  const [otp, setOtp] = useState('');
  const isOtpComplete = otp.length === 4;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.infoText}>Confirm transaction information</Text>
        
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>From</Text>
          <TextInput style={styles.input} value="**** **** **** 6789" editable={false} />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>To</Text>
          <TextInput style={styles.input} value={name} editable={false} />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Card number</Text>
          <View style={styles.inputIconContainer}>
            <TextInput style={styles.input} value={cardNumber} editable={false} />
          </View>
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Transaction fee</Text>
          <TextInput style={styles.input} value="10$" editable={false} />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Content</Text>
          <TextInput style={styles.input} value={content} editable={false} />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Amount</Text>
          <TextInput style={styles.input} value={`$${amount}`} editable={false} />
        </View>

        <View style={styles.otpContainer}>
            <Text style={styles.label}>Get OTP to verify transaction</Text>
            <View style={styles.otpInputRow}>
                <TextInput 
                  style={styles.otpInput} 
                  placeholder="OTP" 
                  keyboardType="numeric" 
                  value={otp} 
                  onChangeText={setOtp} 
                />
                <TouchableOpacity style={styles.getOtpButton}>
                    <Text style={styles.getOtpButtonText}>Get OTP</Text>
                </TouchableOpacity>
            </View>
        </View>

        <TouchableOpacity
          style={[styles.confirmButton, !isOtpComplete && styles.disabledButton]}
          onPress={() => navigation.navigate('TransferCardConfirmation', { amount: amount, beneficiary: name })}
          disabled={!isOtpComplete}>
          <Text style={[styles.confirmButtonText, !isOtpComplete && styles.disabledButtonText]}>
            Confirm
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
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
  },
  backButton: {
    padding: 8,
  },
  backArrow: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    tintColor: '#000',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
    marginLeft: 16,
    top: 2
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
    marginBottom: 24,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#8A8A8E',
    marginBottom: 8,
  },
  input: {
    height: 56,
    width: '100%',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#000',
  },
  inputIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exchangeIcon: {
    position: 'absolute',
    right: 16,
    width: 20,
    height: 20,
  },
  otpContainer: {
    marginTop: 16,
    marginBottom: 32,
  },
  otpInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpInput: {
    height: 56,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#000',
    flex: 1,
    marginRight: 16,
  },
  getOtpButton: {
    height: 56,
    paddingHorizontal: 24,
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  getOtpButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#A9A9D4',
  },
  disabledConfirmButton: {
    backgroundColor: '#EAEAFE',
  },
  confirmButton: {
    height: 56,
    backgroundColor: '#3629B7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
  },
  disabledConfirmButtonText: {
    color: '#A9A9D4',
  },
});

export default ConfirmScreen;
