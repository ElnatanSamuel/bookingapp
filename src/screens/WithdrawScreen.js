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
  Modal,
} from 'react-native';

const amounts = ['$10', '$50', '$100', '$150', '$200', 'Other'];
const accounts = ['1900 8988 5456', '1900 8112 5222', '4411 0000 1234', '1900 8988 5456', '1900 8988 5456'];

const WithdrawScreen = ({ navigation }) => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const handleSelectAccount = (account) => {
    setSelectedAccount(account);
    setModalVisible(false);
  };

  const isVerifyDisabled = (!selectedAmount && !customAmount) || !phoneNumber || !selectedAccount;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Main')} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Withdraw</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image source={require('../assets/images/withdrawill.png')} style={styles.illustration} />

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.dropdown} onPress={() => setModalVisible(true)}>
            <Text style={selectedAccount ? styles.dropdownTextSelected : styles.dropdownText}>
              {selectedAccount || 'Choose account/ card'}
            </Text>
            <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
          </TouchableOpacity>
          {selectedAccount && (
             <Text style={styles.balanceText}>Available balance : 10.000$</Text>
          )}
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="+8564757899"
            placeholderTextColor="#BDBDBD"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.label}>Choose amount</Text>
          {selectedAmount === 'Other' ? (
            <TextInput
              style={styles.input}
              placeholder="Amount"
              placeholderTextColor="#BDBDBD"
              keyboardType="numeric"
              value={customAmount}
              onChangeText={setCustomAmount}
            />
          ) : (
            <View style={styles.amountGrid}>
              {amounts.map((amount) => (
                <TouchableOpacity
                  key={amount}
                  style={[
                    styles.amountButton,
                    selectedAmount === amount && styles.selectedAmountButton,
                  ]}
                  onPress={() => setSelectedAmount(amount)}
                >
                  <Text
                    style={[
                      styles.amountText,
                      selectedAmount === amount && styles.selectedAmountText,
                    ]}
                  >
                    {amount}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity style={[styles.verifyButton, isVerifyDisabled && styles.disabledButton]} disabled={isVerifyDisabled} onPress={() => navigation.navigate('WithdrawConfirmation')}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Choose account:</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Image source={require('../assets/icons/close.png')} style={styles.closeButton} />
                </TouchableOpacity>
            </View>
            {accounts.map((account, index) => (
              <TouchableOpacity key={index} style={styles.accountItem} onPress={() => handleSelectAccount(account)}>
                <Text style={[styles.accountText, selectedAccount === account && styles.selectedAccountText]}>
                  {account}
                </Text>
                {selectedAccount === account && <Text style={styles.checkIcon}>✓</Text>}
              </TouchableOpacity>
            ))}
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
  scrollContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  illustration: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  dropdownText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#BDBDBD',
  },
   dropdownTextSelected: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#333',
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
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
  },
  amountContainer: {
    marginBottom: 32,
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  amountButton: {
    width: '30%',
    backgroundColor: '#F4F5F9',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  selectedAmountButton: {
    backgroundColor: '#3629B7',
  },
  amountText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#333',
  },
  selectedAmountText: {
    color: '#fff',
  },
  verifyButton: {
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#E0E0E0',
  },
  verifyButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#333',
  },
  closeButton: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    tintColor: '#8A8A8E',
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F5F9',
  },
  accountText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#333',
  },
  selectedAccountText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
  },
  checkIcon: {
    fontSize: 20,
    color: '#3629B7',
  },
  balanceText: {
      fontFamily: 'Poppins-Regular',
      fontSize: 14,
      color: '#8A8A8E',
      marginTop: 8,
  }
});

export default WithdrawScreen;
