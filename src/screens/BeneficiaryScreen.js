import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const beneficiaries = {
  card: [
    { name: 'Push', number: '12788980890', avatar: require('../assets/images/Avatar.png') },
    { name: 'Olivia', number: '0345976231', avatar: require('../assets/images/Avatar.png') },
  ],
  sameBank: [
    { name: 'Alexander', number: '12788980890', avatar: require('../assets/images/Avatar.png') },
    { name: 'Harper', number: '0345976231', avatar: require('../assets/images/Avatar.png') },
  ],
  otherBank: [
    { name: 'Thomas', number: '12788980890', avatar: require('../assets/images/Avatar.png') },
    { name: 'Sanmatha', number: '0345976231', avatar: require('../assets/images/Avatar.png') },
    { name: 'Justin Biber', number: '12788980890', avatar: require('../assets/images/Avatar.png') },
  ],
};

const BeneficiaryCard = ({ groupTitle, data }) => (
  <View style={styles.cardContainer}>
    <Text style={styles.groupTitle}>{groupTitle}</Text>
    <View style={styles.card}>
      {data.map((item, index) => (
        <View key={index}>
          <View style={styles.beneficiaryItem}>
            <Image source={item.avatar} style={styles.avatar} />
            <View>
              <Text style={styles.beneficiaryName}>{item.name}</Text>
              <Text style={styles.beneficiaryNumber}>{item.number}</Text>
            </View>
          </View>
          {index < data.length - 1 && <View style={styles.divider} />}
        </View>
      ))}
    </View>
  </View>
);

const BeneficiaryScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beneficiary</Text>
        </View>
        <TouchableOpacity>
          <Image source={require('../assets/icons/search.png')} style={styles.headerIcon} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <BeneficiaryCard groupTitle="Transfer via card number" data={beneficiaries.card} />
        <BeneficiaryCard groupTitle="Transfer to the same bank" data={beneficiaries.sameBank} />
        <BeneficiaryCard groupTitle="Transfer to another bank" data={beneficiaries.otherBank} />
      </ScrollView>
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddBeneficiary')}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    left: -14

  },
  backArrow: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    tintColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    color: '#333',
    top: 2,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingBottom: 20, // To avoid FAB overlap
  },
  cardContainer: {
    marginBottom: 24,
  },
  groupTitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#8A8A8E',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  beneficiaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 16,
  },
  beneficiaryName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#333',
  },
  beneficiaryNumber: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#8A8A8E',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 16,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 40,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3629B7',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  fabIcon: {
    color: '#fff',
    fontSize: 32,
    lineHeight: 36,
  },
});

export default BeneficiaryScreen;
