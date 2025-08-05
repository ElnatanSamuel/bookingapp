import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
} from 'react-native';

const billOptions = (navigation) => [
  {
    id: '1',
    title: 'Electric bill',
    subtitle: 'Pay electric bill this month',
    image: require('../assets/images/electric-bill.png'),
    onPress: () => navigation.navigate('ElectricPayment'),
  },
  {
    id: '2',
    title: 'Water bill',
    subtitle: 'Pay water bill this month',
    image: require('../assets/images/water-bill.png'),
  },
  {
    id: '3',
    title: 'Mobile bill',
    subtitle: 'Pay mobile bill this month',
    image: require('../assets/images/mobile-bill.png'),
  },
  {
    id: '4',
    title: 'Internet bill',
    subtitle: 'Pay internet bill this month',
    image: require('../assets/images/internet-bill.png'),
  },
];

const PayTheBillScreen = ({ navigation }) => {
  const options = billOptions(navigation);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pay the bill</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {options.map(item => (
          <TouchableOpacity key={item.id} style={styles.card} onPress={item.onPress}>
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
    backgroundColor: '#fff',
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
    top: 3,
  },
  scrollViewContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16,
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#888',
  },
  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
});

export default PayTheBillScreen;
