import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, TouchableOpacity, ScrollView } from 'react-native';

const searchItems = [
  {
    title: 'Branch',
    subtitle: 'Search for branch',
    image: require('../assets/images/branchillustration.png'),
  },
  {
    title: 'Interest rate',
    subtitle: 'Search for interest rate',
    image: require('../assets/images/interestrateill.png'),
  },
  {
    title: 'Exchange rate',
    subtitle: 'Search for exchange rate',
    image: require('../assets/images/exchangerateill.png'),
  },
  {
    title: 'Exchange',
    subtitle: 'Exchange amount of money',
    image: require('../assets/images/exchangeill.png'),
  },
];

const SearchScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {searchItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card} onPress={() => {
              if (item.title === 'Branch') {
                navigation.navigate('Branch');
              } else if (item.title === 'Interest rate') {
                navigation.navigate('InterestRate');
              } else if (item.title === 'Exchange') {
                navigation.navigate('Exchange');
              }
            }}> 
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <Image source={item.image} style={styles.cardImage} />
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    tintColor: '#000000',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#000000',
    top: 3
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 1,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#000000',
  },
  cardSubtitle: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: '#8A8A8E',
    marginTop: 4,
  },
  cardImage: {
    width: 100,
    height: 80,
    resizeMode: 'contain',
  },
});

export default SearchScreen;
