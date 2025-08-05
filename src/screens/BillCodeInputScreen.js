import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
} from 'react-native';

const BillCodeInputScreen = ({ navigation }) => {
  const [billCode, setBillCode] = useState('');
  const isButtonEnabled = billCode.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pay the bill</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Type internet bill code</Text>
          <TextInput
            style={styles.input}
            placeholder="Bill code"
            placeholderTextColor="#BDBDBD"
            value={billCode}
            onChangeText={setBillCode}
          />
          <Text style={styles.infoText}>
            Please enter the correct bill code to check information.
          </Text>
          <TouchableOpacity 
            style={[styles.checkButton, isButtonEnabled && styles.checkButtonEnabled]}
            disabled={!isButtonEnabled}
            onPress={() => navigation.navigate('ElectricBillOTP')}
          >
            <Text style={[styles.checkButtonText, isButtonEnabled && styles.checkButtonTextEnabled]}>Check</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#888',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 16,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#888',
    marginBottom: 24,
  },
  checkButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  checkButtonText: {
    color: '#BDBDBD',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  checkButtonEnabled: {
    backgroundColor: '#3629B7',
  },
  checkButtonTextEnabled: {
    color: '#fff',
  },
});

export default BillCodeInputScreen;
