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

const transactions = {
  Today: [
    { id: '1', icon: require('../assets/icons/droplet.png'), title: 'Water Bill', status: 'Unsuccessfully', amount: -280 },
  ],
  Yesterday: [
    { id: '2', icon: require('../assets/icons/salary.png'), title: 'Income: Salary Oct', status: 'Successfully', amount: 1200 },
    { id: '3', icon: require('../assets/icons/electric.png'), title: 'Electric Bill', status: 'Successfully', amount: -480 },
    { id: '4', icon: require('../assets/icons/income.png'), title: 'Income : Jane transfers', status: 'Successfully', amount: 500 },
    { id: '5', icon: require('../assets/icons/internetbill.png'), title: 'Internet Bill', status: 'Successfully', amount: -100 },
  ],
};

const TransactionItem = ({ item }) => (
  <View style={styles.transactionItem}>
    <View style={[styles.transactionIconContainer, { backgroundColor: item.amount > 0 ? '#3629B7' : '#FF4267' }]}>
      <Image source={item.icon} style={styles.transactionIcon} />
    </View>
    <View style={styles.transactionDetails}>
      <Text style={styles.transactionTitle}>{item.title}</Text>
      <Text style={styles.transactionStatus}>{item.status}</Text>
    </View>
    <Text style={[styles.transactionAmount, { color: item.amount > 0 ? '#27AE60' : '#EB5757' }]}>
      {item.amount > 0 ? `+$${item.amount}` : `-$${Math.abs(item.amount)}`}
    </Text>
  </View>
);

const TransactionReportScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3629B7" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction report</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.cardContainer}>
          <Image source={require('../assets/images/atmcards.png')} style={styles.cardBg} />
        </View>
        <ScrollView style={styles.transactionList} showsVerticalScrollIndicator={false}>
          {Object.keys(transactions).map(date => (
            <View key={date}>
              <Text style={styles.dateHeader}>{date}</Text>
              {transactions[date].map(item => <TransactionItem key={item.id} item={item} />)}
            </View>
          ))}
        </ScrollView>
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
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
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
    marginLeft: 16,
    top: 2,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 80,
  },
  cardContainer: {
    marginHorizontal: 24,
    height: 300,
    borderRadius: 20,
    marginTop: -100,
    overflow: 'hidden',
    position: 'relative',
    
  },
  cardBg: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'contain',
  },

  transactionList: {
    paddingHorizontal: 20,
    paddingTop: 24,
    
  },
  dateHeader: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  transactionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,

  },
  transactionIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#333',
  },
  transactionStatus: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#8A8A8E',
  },
  transactionAmount: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});

export default TransactionReportScreen;