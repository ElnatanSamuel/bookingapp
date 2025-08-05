import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  Modal,
} from 'react-native';

const AddBeneficiaryScreen = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('anotherBank');
  const [isBankModalVisible, setBankModalVisible] = useState(false);
  const [isBranchModalVisible, setBranchModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [transactionName, setTransactionName] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  const isFormValid = selectedBank && selectedBranch && transactionName && cardNumber;

  const banks = ['Fifth Third', 'Bank of the West', 'Wells Fargo', 'JP Morgan Chase', 'US Bank', 'HSBC Bank', 'Citibank', 'Ame Express'];
  const branches = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add new</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarBG}>
              <Image source={require('../assets/icons/avatar.png')} style={styles.avatar} />
            </View>
            <TouchableOpacity style={styles.addAvatarButton}>
              <Text style={styles.addAvatarIcon}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.avatarName}>Push Puttichai</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.transactionOptions}>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTab === 'card' && styles.selectedOptionCard]}
              onPress={() => setSelectedTab('card')}
            >
              <Image source={require('../assets/icons/creditcard2.png')} style={[styles.optionIcon, selectedTab === 'card' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTab === 'card' && styles.selectedOptionText]}>Transfer via card number</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTab === 'bank' && styles.selectedOptionCard]}
              onPress={() => setSelectedTab('bank')}
            >
              <Image source={require('../assets/icons/avatar.png')} style={[styles.optionIcon, selectedTab === 'bank' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTab === 'bank' && styles.selectedOptionText]}>Transfer to the same bank</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.optionCard, selectedTab === 'anotherBank' && styles.selectedOptionCardOrange]}
              onPress={() => setSelectedTab('anotherBank')}
            >
              <Image source={require('../assets/icons/bank.png')} style={[styles.optionIcon, selectedTab === 'anotherBank' && styles.selectedOptionText]} />
              <Text style={[styles.optionText, selectedTab === 'anotherBank' && styles.selectedOptionText]}>Transfer to another bank</Text>
            </TouchableOpacity>
          </ScrollView>

        <View style={styles.formContainer}>
          <TouchableOpacity style={styles.inputdrop} onPress={() => setBankModalVisible(true)}>
            <Text style={{fontSize: 14, fontFamily: 'Poppins-Regular', color: selectedBank ? '#333' : '#BDBDBD'}}>{selectedBank || 'Choose bank'}</Text>
            <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inputdrop} onPress={() => setBranchModalVisible(true)}>
            <Text style={{fontSize: 14, fontFamily: 'Poppins-Regular', color: selectedBranch ? '#333' : '#BDBDBD'}}>{selectedBranch || 'Choose branch'}</Text>
            <Image source={require('../assets/icons/dropdown.png')} style={styles.dropdownIcon} />
          </TouchableOpacity>
          <TextInput 
            style={styles.input} 
            placeholder="Transaction name" 
            placeholderTextColor="#BDBDBD" 
            value={transactionName}
            onChangeText={setTransactionName}
          />
          <TextInput 
            style={styles.input} 
            placeholder="Card number" 
            placeholderTextColor="#BDBDBD" 
            keyboardType="numeric" 
            value={cardNumber}
            onChangeText={setCardNumber}
          />
        </View>

        <TouchableOpacity 
          style={[styles.saveButton, isFormValid && styles.activeSaveButton]}
          disabled={!isFormValid}
          onPress={() => navigation.navigate('BeneficiaryConfirm', {
            bank: selectedBank,
            branch: selectedBranch,
            name: transactionName,
            cardNumber: cardNumber,
          })}
        >
          <Text style={styles.saveButtonText}>Save to directory</Text>
        </TouchableOpacity>
      </ScrollView>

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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  transactionOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  optionCard: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    padding: 16,
    minWidth: 110,
  },
  selectedOptionCard: {
    backgroundColor: '#3629B7',
  },
  selectedOptionCardOrange: {
    backgroundColor: '#FFC107',
  },
  optionIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: 'grey',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: 'grey',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#fff',
    tintColor: '#fff',
    fontFamily: 'Poppins-SemiBold',
  },
  inputdrop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: 16,
    height: 56,
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    padding: 16,
    height: 56,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    marginBottom: 16,
    color: '#000'
  },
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
    paddingBottom: 40,
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 24,

  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarBG: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  addAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3629B7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  addAvatarIcon: {
    color: '#fff',
    fontSize: 20,
    lineHeight: 24,
  },
  avatarName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#3629B7',
  },
  
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#BDBDBD',
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  activeSaveButton: {
    backgroundColor: '#3629B7',
  },
  saveButton: {
    marginTop: 24,
    backgroundColor: '#E0E0E0',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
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
});

export default AddBeneficiaryScreen;
