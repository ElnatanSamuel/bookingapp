import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';

const CreditCardConfirmationScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.content}>
        <Image 
          source={require('../assets/images/cardpaymentill.png')} 
          style={styles.illustration}
        />
        <Text style={styles.title}>Transaction successfully!</Text>
        <Text style={styles.subtitle}>You have successfully traded!</Text>
        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={() => navigation.navigate('Main')}
        >
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustration: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginBottom: 48,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#333',
    textAlign: 'center',
    marginBottom: 48,
  },
  confirmButton: {
    width: '100%',
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
});

export default CreditCardConfirmationScreen;
