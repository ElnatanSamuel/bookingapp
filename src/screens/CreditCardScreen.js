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

const transactions = [
  { id: '1', type: 'Buy Camera', date: '02/11/2018', amount: '-$1200', icon: require('../assets/icons/camera.png'), color: '#3629B7' },
  { id: '2', type: 'Buy Television', date: '02/11/2018', amount: '-$1200', icon: require('../assets/icons/tv.png'), color: '#FF3D00' },
  { id: '3', type: 'Buy Camera', date: '02/11/2018', amount: '-$1200', icon: require('../assets/icons/camera.png'), color: '#3629B7' },
  { id: '4', type: 'Buy Television', date: '02/11/2018', amount: '-$1200', icon: require('../assets/icons/tv.png'), color: '#FFC107' },
];

const CreditCardScreen = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [otp, setOtp] = useState('');

  const accounts = [
    { id: '1', name: 'Main account', number: '**** 1234' },
    { id: '2', name: 'Savings', number: '**** 5678' },
    { id: '3', name: 'Credit Card', number: '**** 9012' },
  ];

  const isFormValid = selectedAccount && otp.length === 4;
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Credit card</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.transactionsCard}>
          {transactions.map((item, index) => (
            <View key={item.id} style={styles.transactionItem}>
              <View style={[styles.transactionIconWrapper, { backgroundColor: item.color }]}>
                <Image source={item.icon} style={styles.transactionIcon} />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionType}>{item.type}</Text>
                <Text style={styles.transactionDate}>{item.date}</Text>
              </View>
              <Text style={styles.transactionAmount}>{item.amount}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalAmount}>-$3100</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.accountSelector} onPress={() => setModalVisible(true)}>
          <Text style={styles.accountSelectorText}>
            {selectedAccount ? selectedAccount.name : 'Choose account/card'}
          </Text>
          <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
        </TouchableOpacity>

        <Text style={styles.otpLabel}>Get OTP to verify transaction</Text>
        <View style={styles.otpContainer}>
          <TextInput 
            style={styles.otpInput} 
            placeholder="OTP" 
            placeholderTextColor="#BDBDBD" 
            keyboardType="numeric"
            maxLength={4}
            value={otp}
            onChangeText={setOtp}
          />
          <TouchableOpacity style={styles.getOtpButton}>
            <Text style={styles.getOtpButtonText}>Get OTP</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.payButton, isFormValid && styles.activePayButton]}
          disabled={!isFormValid}
          onPress={() => navigation.navigate('CreditCardConfirmation')}
        >
          <Text style={styles.payButtonText}>Pay</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Account</Text>
            <FlatList
              data={accounts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedAccount(item);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.name} ({item.number})</Text>
                  {selectedAccount?.id === item.id && 
                    <Image source={require('../assets/icons/tick.png')} style={styles.checkmarkIcon} />
                  }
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
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  transactionsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 0,
    marginBottom: 24,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  transactionIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#fff',
  },
  transactionDetails: {
    flex: 1,
    marginLeft: 16,
  },
  transactionType: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
  transactionDate: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#888',
  },
  transactionAmount: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FF3D00',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    marginVertical: 8,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
  },
  totalLabel: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
  },
  totalAmount: {
    fontSize: 24,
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
    backgroundColor: '#fff',
  },
  accountSelectorText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#BDBDBD',
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  otpLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#333',
    marginBottom: 8,
  },
  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  otpInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    marginRight: 16,
    backgroundColor: '#fff',
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  getOtpButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  getOtpButtonText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#BDBDBD',
    fontSize: 14,
  },
  payButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#BDBDBD',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  activePayButton: {
    backgroundColor: '#3629B7',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '50%',
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalItem: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalItemText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  checkmarkIcon: {
    width: 20,
    height: 20,
    tintColor: '#3629B7',
  },
});

export default CreditCardScreen;
