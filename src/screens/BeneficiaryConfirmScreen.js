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

const BeneficiaryConfirmScreen = ({ route, navigation }) => {
  const { bank, branch, name, cardNumber } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3629B7" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beneficiary</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.avatarWrapper}>
            <Image source={require('../assets/images/Avatar.png')} style={styles.avatar} />
        </View>
        <Text style={styles.beneficiaryName}>{name || 'Push Puttichai'}</Text>

        <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Choose bank</Text>
                <View style={styles.detailValueContainer}>
                  <Text style={styles.detailValue}>{bank || 'Citibank'}</Text>
                </View>
            </View>
            <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Choose branch</Text>
                <View style={styles.detailValueContainer}>
                  <Text style={styles.detailValue}>{branch || 'New York'}</Text>
                </View>
            </View>
            <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Transaction name</Text>
                <View style={styles.detailValueContainer}>
                  <Text style={styles.detailValue}>{name || 'Push Putchai'}</Text>
                </View>
            </View>
            <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Card number</Text>
                <View style={styles.detailValueContainer}>
                  <Text style={styles.detailValue}>{cardNumber || '1235 6478 990'}</Text>
                </View>
            </View>
        </View>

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
    backgroundColor: '#3629B7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop:16 ,
    paddingBottom: 60,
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
    tintColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
    top: 3,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  avatarWrapper: {
      marginTop: -60,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 5,
      borderRadius: 50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  beneficiaryName: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#3629B7',
    marginBottom: 32,
  },
  detailsContainer: {
      width: '100%',
  },
  detailItem: {
      marginBottom: 16,
  },
  detailLabel: {
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
      color: '#888',
      marginBottom: 8,
      paddingLeft: 4,
  },
  detailValueContainer: {
      borderWidth: 1,
      borderColor: '#E0E0E0',
      borderRadius: 12,
      padding: 16,
  },
  detailValue: {
      fontSize: 16,
      fontFamily: 'Poppins-Regular',
      color: '#000',
  },
  confirmButton: {
    marginTop: 'auto',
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

export default BeneficiaryConfirmScreen;
