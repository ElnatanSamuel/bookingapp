import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';

const MobilePrepaidSuccessScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.content}>
        <Image source={require('../assets/images/paymentsuccessill.png')} style={styles.illustration} />
        <Text style={styles.title}>Payment success!</Text>
        <Text style={styles.subtitle}>You have successfully paid mobile prepaid!</Text>
        <TouchableOpacity style={styles.confirmButton} onPress={() => navigation.navigate('Main')}>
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
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 48,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: '#3629B7',
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#8A8A8E',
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

export default MobilePrepaidSuccessScreen;
