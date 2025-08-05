import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';

const billDetails = [
  { label: 'Name', value: 'Jackson Maine' },
  { label: 'Address', value: '403 East 4th Street, Santa Ana' },
  { label: 'Phone number', value: '+8424599721' },
  { label: 'Code', value: '#2343543' },
  { label: 'From', value: '01/10/2019' },
  { label: 'To', value: '01/11/2019' },
];

const accounts = [
    { id: '1', name: 'Main account', number: '**** 1234' },
    { id: '2', name: 'Savings account', number: '**** 5678' },
    { id: '3', name: 'Credit Card', number: '**** 9876' },
];

const ElectricBillOTPScreen = ({ navigation }) => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [otp, setOtp] = useState('');

    const isButtonEnabled = selectedAccount && otp.length === 4;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Electric bill</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>All the Bills</Text>
          {billDetails.map((item, index) => (
            <View key={index} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{item.label}</Text>
              <Text style={styles.detailValue}>{item.value}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Electric fee</Text>
            <Text style={styles.feeValue}>$470</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tax</Text>
            <Text style={styles.feeValue}>$10</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>$480</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.accountSelector} onPress={() => setModalVisible(true)}>
            <Text style={styles.accountSelectorText}>
                {selectedAccount ? selectedAccount.name : 'Choose account/ card'}
            </Text>
            <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
        </TouchableOpacity>

        <Text style={styles.otpLabel}>Get OTP to verify transaction</Text>
        <View style={styles.otpContainer}>
            <TextInput 
                style={styles.otpInput}
                placeholder='OTP'
                placeholderTextColor='#BDBDBD'
                keyboardType='numeric'
                maxLength={4}
                value={otp}
                onChangeText={setOtp}
            />
            <TouchableOpacity style={styles.getOtpButton}>
                <Text style={styles.getOtpButtonText}>Get OTP</Text>
            </TouchableOpacity>
        </View>

        <TouchableOpacity 
            style={[styles.payButton, !isButtonEnabled && styles.payButtonDisabled]} 
            disabled={!isButtonEnabled}
            onPress={() => navigation.navigate('ElectricBillConfirmation')}
        >
          <Text style={[styles.payButtonText, !isButtonEnabled && styles.payButtonTextDisabled]}>Pay the bill</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose account</Text>
            <FlatList
              data={accounts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.accountItem} 
                  onPress={() => {
                    setSelectedAccount(item);
                    setModalVisible(false);
                  }}
                >
                  <View style={styles.accountDetails}>
                    <Text style={styles.accountName}>{item.name}</Text>
                    <Text style={styles.accountNumber}>{item.number}</Text>
                  </View>
                  {selectedAccount?.id === item.id && (
                      <Image source={require('../assets/icons/tick.png')} style={styles.tickIcon} />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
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
  scrollViewContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 20,
    shadowColor: 'rgba(0,0,0,0.1)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#888',
  },
  detailValue: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  feeValue: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#000',
  },
  totalValue: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#FF3D00',
  },
  accountSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  accountSelectorText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#000',
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    
  },
  otpLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#888',
    marginBottom: 8,
  },
  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  otpInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginRight: 16,
  },
  getOtpButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  getOtpButtonText: {
    color: '#BDBDBD',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  payButton: {
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  payButtonDisabled: {
    backgroundColor: '#F0F0F0',
  },
  payButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  payButtonTextDisabled: {
      color: '#BDBDBD'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    height: '45%',
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 24,
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  accountDetails: {
      flexDirection: 'column'
  },
  accountName: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  accountNumber: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#888',
  },
  tickIcon: {
    width: 24,
    height: 24,
  },
});

export default ElectricBillOTPScreen;
