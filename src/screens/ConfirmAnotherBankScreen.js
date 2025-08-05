import React from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ConfirmAnotherBankScreen = ({ route, navigation }) => {
  const { bank, branch, name, cardNumber, amount, note } = route.params;
  const insets = useSafeAreaInsets();
  const [otp, setOtp] = React.useState('');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.infoText}>Confirm transaction information</Text>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>From</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>**** **** 6789</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>To</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>{name}</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Beneficiary bank</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>{bank}</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Card number</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>{cardNumber}</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Transaction fee</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>10$</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Note</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>{note}</Text>
          </View>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Amount</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.valueText}>${amount}</Text>
          </View>
        </View>

        <View style={styles.otpContainer}>
          <Text style={styles.label}>Get OTP to verify transaction</Text>
          <View style={styles.otpInputContainer}>
            <TextInput style={styles.otpInput} placeholder="OTP" placeholderTextColor="#B0B0B0" value={otp} onChangeText={setOtp} keyboardType="numeric" />
            <TouchableOpacity style={styles.getOtpButton}>
              <Text style={styles.getOtpButtonText}>Get OTP</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.confirmButton, otp && styles.enabledConfirmButton]}
          disabled={!otp}
          onPress={() => navigation.navigate('TransferCardConfirmation', { amount, beneficiary: name })}
        >
          <Text style={[styles.confirmButtonText, otp && styles.enabledConfirmButtonText]}>Confirm</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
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
  content: {
    padding: 24,
  },
  infoText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 24,
  },
  infoGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: 16,
  },
  valueText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  otpContainer: {
    marginTop: 16,
  },
  otpInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  otpInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#000',
  },
  getOtpButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginLeft: 12,
  },
  getOtpButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
  },
  confirmButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 32,
  },
  enabledConfirmButton: {
    backgroundColor: '#3629B7',
  },
  confirmButtonText: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#B0B0B0',
  },
  enabledConfirmButtonText: {
    color: '#fff',
  },
});

export default ConfirmAnotherBankScreen;
