import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';

const PasswordChangedScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrowImage} />
      </TouchableOpacity>
      <View style={styles.content}>
        <Image source={require('../assets/images/changepasswordillustration.png')} style={styles.illustration} />
        <Text style={styles.title}>Change password successfully!</Text>
        <Text style={styles.subtitle}>You have successfully change password. Please use the new password when Sign in.</Text>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('SignIn')}
          style={styles.button}
          labelStyle={styles.buttonText}
          buttonColor={'#281C9D'}
        >
          Ok
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
    padding: 8,
  },
  backArrowImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  illustration: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 40,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#281C9D',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: 'rgba(0, 0, 0, 0.7)',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default PasswordChangedScreen;
