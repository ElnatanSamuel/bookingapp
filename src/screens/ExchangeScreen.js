import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, StatusBar, Modal, FlatList } from 'react-native';

const ExchangeScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('USD');
  const [activeSelector, setActiveSelector] = useState('from');

  const currencies = [
    { code: 'VND', name: 'Viet Nam Dong' },
    { code: 'HK$', name: 'Hong Kong Dollar' },
    { code: 'USD', name: 'Dollar' },
    { code: 'NT$', name: 'Taiwan Dollar' },
    { code: 'J$', name: 'Jamaika Dollar' },
  ];

  const openModal = (selector) => {
    setActiveSelector(selector);
    setModalVisible(true);
  };

  const selectCurrency = (currency) => {
    if (activeSelector === 'from') {
      setFromCurrency(currency.code);
    } else {
      setToCurrency(currency.code);
    }
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Exchange</Text>
      </View>

      <Image source={require('../assets/images/exchangescreenill.png')} style={styles.illustration} />

      <View style={styles.card}>
        <View style={styles.inputSection}>
          <Text style={styles.label}>From</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Amount"
              placeholderTextColor="rgba(0,0,0, 0.3)"
              keyboardType="numeric"
            />
            <View style={styles.separator} />
            <TouchableOpacity style={styles.currencySelector} onPress={() => openModal('from')}>
              <Text style={styles.currencyText}>{fromCurrency}</Text>
              <Image source={require('../assets/icons/dropdown.png')} style={styles.chevron} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.swapIconContainer}>
            <Image source={require('../assets/icons/exchange.png')} style={styles.swapIcon} />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>To</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Amount"
              placeholderTextColor="rgba(0,0,0, 0.3)"
              keyboardType="numeric"
            />
            <View style={styles.separator} />
            <TouchableOpacity style={styles.currencySelector} onPress={() => openModal('to')}>
              <Text style={styles.currencyText}>{toCurrency}</Text>
              <Image source={require('../assets/icons/dropdown.png')} style={styles.chevron} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.exchangeButton} disabled>
          <Text style={styles.exchangeButtonText}>Exchange</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select the currency</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Image source={require('../assets/icons/close.png')} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={currencies}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => {
                const isSelected = (activeSelector === 'from' && fromCurrency === item.code) || (activeSelector === 'to' && toCurrency === item.code);
                return (
                  <TouchableOpacity style={styles.currencyRow} onPress={() => selectCurrency(item)}>
                    <Text style={[styles.currencyName, isSelected && styles.selectedCurrencyName]}>
                      {item.code} ({item.name})
                    </Text>
                    {isSelected && (
                      <Image source={require('../assets/icons/tick.png')} style={styles.checkmarkIcon} />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20, 
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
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
  illustration: {
    width: 320,
    height: 250,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  card: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputSection: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: 'rgba(0,0,0, 0.4)',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    height: 56,
  },
  input: {
    width: '60%',
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  separator: {
    width: 1,
    height: '60%',
    backgroundColor: 'rgba(0,0,0, 0.3)',
  },
  currencySelector: {
    width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  currencyText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: 'rgba(0,0,0, 0.3)',
    marginRight: 8,
  },
  chevron: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  swapIconContainer: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: -8, 
    zIndex: 1,
  },
  swapIcon: {
    width: 48,
    height: 24,
    resizeMode: 'contain',
  },
  exchangeButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#EAEAFE',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  exchangeButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#A9A9D4',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#000000',
  },
  closeIcon: {
    width: 14,
    height: 14,
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  currencyName: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
  },
  selectedCurrencyName: {
    fontFamily: 'Poppins-SemiBold',
    color: '#4A37C2',
  },
  checkmarkIcon: {
    width: 16,
    height: 12,
    resizeMode: 'contain',
  },
});

export default ExchangeScreen;
