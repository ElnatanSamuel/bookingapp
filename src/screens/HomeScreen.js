import React from 'react';
import { View, Text, StyleSheet, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';



const HomeScreen = ({ navigation }) => {
  const menuItems = [
    { title: 'Account and Card', icon: require('../assets/icons/wallet.png'), color: '#4A37C2', onPress: () => navigation.navigate('AccountAndCard') },
    { title: 'Transfer', icon: require('../assets/icons/transfer.png'), color: '#E94A63', onPress: () => navigation.navigate('Transfer') },
    { title: 'Withdraw', icon: require('../assets/icons/withdraw.png'), color: '#34A853', onPress: () => navigation.navigate('Withdraw') },
    { title: 'Mobile prepaid', icon: require('../assets/icons/prepaid.png'), color: '#F2994A', onPress: () => navigation.navigate('MobilePrepaid') },
    { title: 'Pay the bill', icon: require('../assets/icons/recipt.png'), color: '#2D9CDB', onPress: () => navigation.navigate('PayTheBill') },
    { title: 'Save online', icon: require('../assets/icons/piggybank.png'), color: '#BB6BD9' },
    { title: 'Credit card', icon: require('../assets/icons/creditcard.png'), color: '#EB5757', onPress: () => navigation.navigate('CreditCard') },
    { title: 'Transaction report', icon: require('../assets/icons/report.png'), color: '#4A37C2', onPress: () => navigation.navigate('TransactionReport') },
    { title: 'Beneficiary', icon: require('../assets/icons/contacts.png'), color: '#E94A63', onPress: () => navigation.navigate('Beneficiary') },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A37C2" />  
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={require('../assets/images/Avatar.png')} style={styles.avatar} />
          <Text style={styles.headerText}>Hi, Push Puttichai</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Image source={require('../assets/icons/notification.png')} style={styles.notificationIcon} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <View style={styles.body}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
<View style={styles.cardImageContainer}>
            <Image source={require('../assets/images/atmcards.png')} style={styles.cardImage} />
          </View>

          <View style={styles.menuGrid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.menuItem} onPress={item?.onPress}>
                <View style={styles.menuIconContainer}>
                  <Image source={item.icon} style={styles.menuIcon} />
                </View>
                <Text style={styles.menuItemText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardImageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  cardImage: {
    width: 800,
    height: 280, 
    resizeMode: 'contain',
  },
  body: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  container: {
    flex: 1,
    backgroundColor: '#4A37C2',
  },
  header: {
    backgroundColor: '#4A37C2',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,  
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  notificationButton: {
    padding: 8,
  },
  notificationIcon: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#E94A63',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4A37C2',
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: 'Poppins-Bold',
  },
  scrollViewContent: {
    paddingBottom: 20,
    marginTop: -20,
  },
  card: {
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    marginTop: -40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 15,
  },
  cardName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
  },
  cardType: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    opacity: 0.8,
    marginTop: 4,
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    marginTop: 24,
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
  },
  cardBalance: {
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
  },
  visaLogo: {
    width: 60,
    height: 20,
    resizeMode: 'contain',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: -20,
  },
  menuItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 2,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',

  },
  menuIcon: {
    width: 28,
    height: 28,
  },
  menuItemText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: '#333333',
    textAlign: 'center',
  },
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 80,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
    paddingBottom: 10, // For home indicator
  },
  tabItem: {
    alignItems: 'center',
  },
  activeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4A37C2',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tabIcon: {
    width: 24,
    height: 24,
    tintColor: '#8A8A8E',
  },
  activeTabText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
  },
});

export default HomeScreen;
