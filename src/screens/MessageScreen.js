import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, StatusBar, FlatList } from 'react-native';

const messagesData = [
  {
    id: '1',
    icon: require('../assets/icons/bank.png'),
    title: 'Bank of America',
    subtitle: 'Bank of America : 256486 is the au...',
    time: 'Today',
    iconBgColor: '#3629B7',
  },
  {
    id: '2',
    icon: require('../assets/icons/avatar.png'),
    title: 'Account',
    subtitle: 'Your account is limited. Please foll...',
    time: '12/10',
    iconBgColor: '#FF4267',
  },
  {
    id: '3',
    icon: require('../assets/icons/alert.png'),
    title: 'Alert',
    subtitle: 'Your statement is ready for you to...',
    time: '11/10',
    iconBgColor: '#0890FE',
  },
  {
    id: '4',
    icon: require('../assets/icons/paypal.png'),
    title: 'Paypal',
    subtitle: 'Your account has been locked. Ple...',
    time: '10/11',
    iconBgColor: '#FFAF2A',
  },
  {
    id: '5',
    icon: require('../assets/icons/withdraw.png'),
    title: 'Withdraw',
    subtitle: 'Dear customer, 2987456 is your co...',
    time: '10/12',
    iconBgColor: '#52D5BA',
  },
];


const MessageItem = ({ item, onPress }) => (
  <TouchableOpacity style={styles.messageItem} onPress={onPress}>
    <View style={[styles.iconContainer, { backgroundColor: item.iconBgColor }]}> 
      <Image source={item.icon} style={styles.messageIcon} />
    </View>
    <View style={styles.messageTextContainer}>
      <Text style={styles.messageTitle}>{item.title}</Text>
      <Text style={styles.messageSubtitle}>{item.subtitle}</Text>
    </View>
    <Text style={styles.messageTime}>{item.time}</Text>
  </TouchableOpacity>
);

const MessageScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Message</Text>
      </View>

      <FlatList
        data={messagesData}
        renderItem={({ item }) => (
          <MessageItem item={item} onPress={() => navigation.navigate('ChatDetail', { title: item.title })} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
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
  listContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageIcon: {
    width: 24,
    height: 24,
  },
  messageTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  messageTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  messageSubtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
    marginTop: 4,
  },
  messageTime: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 24,
    height: 24,
    tintColor: '#8A8A8E',
  },
  navItemMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3629B7',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  navIconMessage: {
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
  navText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
    marginLeft: 8,
  },
});

export default MessageScreen;

