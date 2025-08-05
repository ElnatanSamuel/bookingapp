import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

const TransferCardConfirmationScreen = ({ route, navigation }) => {
  const { amount, beneficiary } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm</Text>
      </View>

      <View style={styles.content}>
        <Image source={require('../assets/images/transfercardill.png')} style={styles.illustration} />
        <Text style={styles.successTitle}>Transfer successful!</Text>
        <Text style={styles.successMessage}>
          You have successfully transferred <Text style={styles.amount}>${amount}</Text> to <Text style={styles.beneficiary}>{beneficiary}</Text>!
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Transfer')}>
          <Text style={styles.buttonText}>Confirm</Text>
        </TouchableOpacity>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustration: {
    width: 350,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 40,
  },
  successTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  amount: {
    fontFamily: 'Poppins-SemiBold',
    color: '#E91E63',
  },
  beneficiary: {
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#3629B7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
  },
});

export default TransferCardConfirmationScreen;
