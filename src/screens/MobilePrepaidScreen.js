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

const beneficiaries = [
  { id: 'add', name: 'Add' },
  { id: '1', name: 'Emma', avatar: require('../assets/images/Avatar.png') },
  { id: '2', name: 'Justin', avatar: require('../assets/images/avatar2.png') },
];

const amounts = ['$10', '$20', '$30', 'Other'];
const accounts = ['1900 8988 5456', '1900 8112 5222', '4411 0000 1234'];

const MobilePrepaidScreen = ({ navigation }) => {
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const handleSelectAccount = (account) => {
    setSelectedAccount(account);
    setModalVisible(false);
  };

  const isConfirmDisabled = !selectedAccount || !selectedBeneficiary || (!selectedAmount && !customAmount) || !phoneNumber;

  const handleConfirm = () => {
    navigation.navigate('MobilePrepaidConfirm', {
      from: selectedAccount,
      to: phoneNumber,
      amount: selectedAmount === 'Other' ? customAmount : selectedAmount,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mobile prepaid</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity style={styles.dropdown} onPress={() => setModalVisible(true)}>
          <Text style={selectedAccount ? styles.dropdownTextSelected : styles.dropdownText}>
            {selectedAccount || 'Choose account / card'}
          </Text>
          <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
        </TouchableOpacity>

        <View style={styles.directoryContainer}>
          <Text style={styles.directoryTitle}>Directory</Text>
          <TouchableOpacity>
            <Text style={styles.findBeneficiary}>Find beneficiary</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.beneficiaryList}>
          {beneficiaries.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.beneficiaryCard,
                selectedBeneficiary === item.id && styles.selectedBeneficiaryCard,
              ]}
              onPress={() => setSelectedBeneficiary(item.id)}
            >
              {item.id === 'add' ? (
                <View style={styles.addIconContainer}>
                  <Text style={styles.addIcon}>+</Text>
                </View>
              ) : (
                <Image source={item.avatar} style={styles.beneficiaryAvatar} />
              )}
              <Text style={[styles.beneficiaryName, selectedBeneficiary === item.id && styles.selectedBeneficiaryName]}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone number</Text>
          <TextInput
            style={styles.input}
            placeholder="Phone number"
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

        <TouchableOpacity style={[styles.confirmButton, isConfirmDisabled && styles.disabledButton]} disabled={isConfirmDisabled} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm</Text>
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
                <Text style={styles.closeButton}>X</Text>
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
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
  },
  inputContainer: {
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
    backgroundColor: '#fff',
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
    marginBottom: 24,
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
  directoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  directoryTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#8A8A8E',
  },
  findBeneficiary: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#3629B7',
  },
  beneficiaryList: {
    paddingBottom: 24,
  },
  beneficiaryCard: {
    width: 100,
    height: 120,
    borderRadius: 16,
    backgroundColor: '#F4F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedBeneficiaryCard: {
    backgroundColor: '#3629B7',
  },
  selectedBeneficiaryName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#fff',
  },
  addIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8E6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  addIcon: {
    fontSize: 32,
    color: '#3629B7',
    fontWeight: '300',
  },
  beneficiaryAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  beneficiaryName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#333',
  },
  amountContainer: {
    marginBottom: 32,
  },
  amountGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amountButton: {
    flex: 1,
    backgroundColor: '#F4F5F9',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 8,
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
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#8A8A8E',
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
});

export default MobilePrepaidScreen;
