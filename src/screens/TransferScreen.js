import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, StatusBar, ScrollView, Modal, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const beneficiaries = [
  { id: '1', name: 'Emma', avatar: require('../assets/images/avatar2.png') },
  { id: '2', name: 'Justin', avatar: require('../assets/images/Avatar.png') },
  { id: '3', name: 'Anna', avatar: require('../assets/images/avatar2.png') },
  { id: '4', name: 'Mike', avatar: require('../assets/images/Avatar.png') },
];

const TransferScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [selectedTransaction, setSelectedTransaction] = useState('card');
  const [selectedBeneficiary, setSelectedBeneficiary] = useState('1');
  const [isBankModalVisible, setBankModalVisible] = useState(false);
  const [isBranchModalVisible, setBranchModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [otherBankName, setOtherBankName] = useState('');
  const [otherBankCardNumber, setOtherBankCardNumber] = useState('');
  const [otherBankAmount, setOtherBankAmount] = useState('');
  const [otherBankNote, setOtherBankNote] = useState('');
  const [saveBeneficiary, setSaveBeneficiary] = useState(false);
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [content, setContent] = useState('');

  const banks = ['Fifth Third', 'Bank of the West', 'Wells Fargo', 'JP Morgan Chase', 'US Bank', 'HSBC Bank', 'Citibank', 'Ame Express'];
  const branches = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];

  const isOtherBankFormValid = selectedBank && selectedBranch && otherBankName && otherBankCardNumber && otherBankAmount && otherBankNote;

  const isFormValid = name && cardNumber && amount && content;

  const handleConfirm = () => {
    if (isFormValid && selectedTransaction === 'card') {
      navigation.navigate('Confirm', { name, cardNumber, amount, content });
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transfer</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.accountSelector}>
            <Text style={styles.accountSelectorText}>Choose account / card</Text>
            <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose transaction</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.transactionOptions}>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTransaction === 'card' && styles.selectedOptionCard]}
              onPress={() => setSelectedTransaction('card')}
            >
              <Image source={require('../assets/icons/creditcard2.png')} style={[styles.optionIcon, selectedTransaction === 'card' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTransaction === 'card' && styles.selectedOptionText]}>Transfer via card number</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTransaction === 'bank' && styles.selectedOptionCard]}
              onPress={() => setSelectedTransaction('bank')}
            >
              <Image source={require('../assets/icons/avatar.png')} style={[styles.optionIcon, selectedTransaction === 'bank' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTransaction === 'bank' && styles.selectedOptionText]}>Transfer to the same bank</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTransaction === 'other' && styles.selectedOptionCardOrange]}
              onPress={() => setSelectedTransaction('other')}
            >
              <Image source={require('../assets/icons/bank.png')} style={[styles.optionIcon, selectedTransaction === 'other' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTransaction === 'other' && styles.selectedOptionText]}>Transfer to another bank</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.beneficiaryHeader}>
            <Text style={styles.sectionTitle}>Choose beneficiary</Text>
            <TouchableOpacity>
              <Text style={styles.findBeneficiary}>Find beneficiary</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.beneficiaryList}>
            <TouchableOpacity style={styles.addBeneficiaryCard}>
              <View style={styles.addIconCircle}>
                <Image source={require('../assets/icons/add.png')} style={styles.addIcon} />
              </View>
            </TouchableOpacity>
            {beneficiaries.slice(0, 3).map(b => (
              <TouchableOpacity key={b.id} style={[styles.beneficiaryCard, selectedBeneficiary === b.id && styles.selectedBeneficiaryCard]} onPress={() => setSelectedBeneficiary(b.id)}>
                <Image source={b.avatar} style={[styles.beneficiaryAvatar, selectedBeneficiary === b.id && styles.selectedBeneficiaryAvatar]} />
                <Text style={[styles.beneficiaryName, selectedBeneficiary === b.id && styles.selectedBeneficiaryName]}>{b.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {selectedTransaction === 'other' ? (
          <View style={styles.formCard}>
            <TouchableOpacity style={styles.inputdrop} onPress={() => setBankModalVisible(true)}>
              <Text style={{fontSize: 16, fontFamily: 'Poppins-Regular', color: selectedBank ? '#000' : '#B0B0B0'}}>{selectedBank || 'Choose bank'}</Text>
              <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.inputdrop} onPress={() => setBranchModalVisible(true)}>
              <Text style={{fontSize: 16, fontFamily: 'Poppins-Regular', color: selectedBranch ? '#000' : '#B0B0B0'}}>{selectedBranch || 'Choose branch'}</Text>
              <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
            </TouchableOpacity>
            <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#B0B0B0" value={otherBankName} onChangeText={setOtherBankName} />
            <TextInput style={styles.input} placeholder="Card number" placeholderTextColor="#B0B0B0" keyboardType="numeric" value={otherBankCardNumber} onChangeText={setOtherBankCardNumber} />
            <TextInput style={styles.input} placeholder="Amount" placeholderTextColor="#B0B0B0" keyboardType="numeric" value={otherBankAmount} onChangeText={setOtherBankAmount} />
            <TextInput style={styles.input} placeholder="Note" placeholderTextColor="#B0B0B0" value={otherBankNote} onChangeText={setOtherBankNote} />
            <TouchableOpacity style={styles.checkboxContainer} onPress={() => setSaveBeneficiary(!saveBeneficiary)}>
              <View style={[styles.checkbox, saveBeneficiary && styles.checkedCheckbox]}>
                {saveBeneficiary && <Image source={require('../assets/icons/tick.png')} style={styles.checkmarkIconSmall} />}
              </View>
              <Text style={styles.checkboxLabel}>Save to directory of beneficiary</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.confirmButton, !isOtherBankFormValid && styles.disabledConfirmButton]} 
              disabled={!isOtherBankFormValid}
              onPress={() => navigation.navigate('ConfirmAnotherBank', { 
                bank: selectedBank, 
                branch: selectedBranch, 
                name: otherBankName, 
                cardNumber: otherBankCardNumber, 
                amount: otherBankAmount, 
                note: otherBankNote 
              })}
            >
              <Text style={[styles.confirmButtonText, !isOtherBankFormValid && styles.disabledConfirmButtonText]}>Confirm</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formCard}>
            <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#B0B0B0" value={name} onChangeText={setName} />
            <TextInput style={styles.input} placeholder="Card number" placeholderTextColor="#B0B0B0" keyboardType="numeric" value={cardNumber} onChangeText={setCardNumber} />
            <TextInput style={styles.input} placeholder="Amount" placeholderTextColor="#B0B0B0" keyboardType="numeric" value={amount} onChangeText={setAmount} />
            <TextInput style={styles.input} placeholder="Content" placeholderTextColor="#B0B0B0" value={content} onChangeText={setContent} />
            <View style={styles.checkboxContainer}>
              <View style={styles.checkbox} />
              <Text style={styles.checkboxLabel}>Save to directory of beneficiary</Text>
            </View>
            <TouchableOpacity style={[styles.confirmButton, !isFormValid && styles.disabledConfirmButton]} onPress={handleConfirm} disabled={!isFormValid}>
              <Text style={[styles.confirmButtonText, !isFormValid && styles.disabledConfirmButtonText]}>Confirm</Text>
            </TouchableOpacity>
          </View>
        )}

        <Modal
          animationType="slide"
          transparent={true}
          visible={isBankModalVisible || isBranchModalVisible}
          onRequestClose={() => {
            setBankModalVisible(false);
            setBranchModalVisible(false);
          }}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{isBankModalVisible ? 'Choose beneficiary bank' : 'Choose branch'}</Text>
              <View style={styles.searchContainer}>
                <Image source={require('../assets/icons/search.png')} style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
              <FlatList
                data={(isBankModalVisible ? banks : branches).filter(item => item.toLowerCase().includes(searchQuery.toLowerCase()))}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.modalItem}
                    onPress={() => {
                      if (isBankModalVisible) {
                        setSelectedBank(item);
                        setBankModalVisible(false);
                      } else {
                        setSelectedBranch(item);
                        setBranchModalVisible(false);
                      }
                      setSearchQuery('');
                    }}
                  >
                    <Text style={styles.modalItemText}>{item}</Text>
                    {(isBankModalVisible ? selectedBank === item : selectedBranch === item) && 
                      <Image source={require('../assets/icons/tick.png')} style={styles.checkmarkIcon} />
                    }
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>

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
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  accountSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: 16,
    height: 56,
  },
  accountSelectorText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#B0B0B0',
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
  },
  transactionOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  optionCard: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    flex: 1,
    padding: 16,
  },
  selectedOptionCard: {
    backgroundColor: '#3629B7',
  },
  selectedOptionCardOrange: {
    backgroundColor: '#FFB600',
  },
  optionIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: 'grey',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: 'grey',
  },
  selectedOptionText: {
    color: '#fff',
    tintColor: '#fff',
  },
  beneficiaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  findBeneficiary: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#4A37C2',
  },
  beneficiaryList: {
    flexDirection: 'row',
  },
  addBeneficiaryCard: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    height: 56,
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
  checkedCheckbox: {
    backgroundColor: '#3629B7',
    borderColor: '#3629B7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkIconSmall: {
    width: 12,
    height: 12,
    tintColor: '#fff',
  },
  addIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {
    width: 24,
    height: 24,
  },
  selectedBeneficiaryCard: {
    backgroundColor: '#3629B7',
  },
  selectedBeneficiaryName: {
    color: '#fff',
  },
  beneficiaryCard: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 1,
    margin: 8,
  },
  beneficiaryAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
  },
  selectedBeneficiaryAvatar: {
    borderWidth: 2,
    borderColor: '#4A37C2',
  },
  beneficiaryName: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#000',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  input: {
    height: 56,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 16,
    color: '#000',
  },
  inputdrop: {
    height: 56,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginRight: 12,
  },
  checkboxLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
  },
  confirmButton: {
    height: 56,
    backgroundColor: '#3629B7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledConfirmButton: {
    backgroundColor: '#EAEAFE',
  },
  disabledConfirmButtonText: {
    color: '#A9A9D4',
  },
  confirmButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
  },
});

export default TransferScreen;
