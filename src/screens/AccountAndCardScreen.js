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
} from 'react-native';

const cards = [
  { id: '1', bg: require('../assets/images/card1.png') },
  { id: '2', bg: require('../assets/images/card2.png') },
];

const accounts = [
  { id: '1', name: 'Account 1', number: '1900 8988 1234', balance: '$20,000', branch: 'New York' },
  { id: '2', name: 'Account 2', number: '8988 1234', balance: '$12,000', branch: 'New York' },
  { id: '3', name: 'Account 3', number: '1900 1234 2222', balance: '$230,000', branch: 'New York' },
];

const CardItem = ({ card, navigation }) => (
  <TouchableOpacity
    style={styles.cardItemWrapper}
    onPress={() => navigation.navigate('CardDetail', { cardId: card.id })}
  >
    <Image source={card.bg} style={styles.cardBg} />
  </TouchableOpacity>
);

const AccountItem = ({ account }) => (
  <View style={styles.accountItem}>
    <View style={styles.accountHeader}>
      <Text style={styles.accountName}>{account.name}</Text>
      <Text style={styles.accountNumber}>{account.number}</Text>
    </View>
    <View style={styles.accountDetails}>
      <Text style={styles.detailLabel}>Available balance</Text>
      <Text style={styles.balance}>{account.balance}</Text>
    </View>
    <View style={styles.accountDetails}>
      <Text style={styles.detailLabel}>Branch</Text>
      <Text style={styles.branch}>{account.branch}</Text>
    </View>
  </View>
);

const AccountAndCardScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Account');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account and card</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Account' && styles.activeTab]}
          onPress={() => setActiveTab('Account')}
        >
          <Text style={[styles.tabText, activeTab === 'Account' && styles.activeTabText]}>Account</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Card' && styles.activeTab]}
          onPress={() => setActiveTab('Card')}
        >
          <Text style={[styles.tabText, activeTab === 'Card' && styles.activeTabText]}>Card</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentWrapper}>
            {activeTab === 'Account' ? (
            <>
                <View style={styles.profileContainer}>
                <Image source={require('../assets/images/Avatar.png')} style={styles.avatar} />
                <Text style={styles.profileName}>Push Puttichai</Text>
                </View>
                {accounts.map(account => <AccountItem key={account.id} account={account} />)}
            </>
            ) : (
            <>
                {cards.map(card => <CardItem key={card.id} card={card} navigation={navigation} />)}
                <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add card</Text>
                </TouchableOpacity>
            </>
            )}
        </View>
      </ScrollView>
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
    top: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 24,
    paddingHorizontal: 10,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#F4F5F9',
    marginHorizontal: 8,
    flex: 1,
  },
  activeTab: {
    backgroundColor: '#3629B7',
  },
  tabText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#8A8A8E',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#fff',
  },
  scrollContainer: {
    paddingBottom: 24,
  },
  contentWrapper: {
    paddingHorizontal: 24,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 16,
  },
  profileName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#3629B7',
  },
  accountItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  accountHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  accountName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#333',
  },
  accountNumber: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#333',
  },
  accountDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#8A8A8E',
  },
  balance: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#27AE60',
  },
  branch: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#3629B7',
  },
  cardItemWrapper: {
    height: 200,
  },
  cardBg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  addButton: {
    backgroundColor: '#3629B7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
});

export default AccountAndCardScreen;