import React from 'react';
import { View, Text, StyleSheet, StatusBar, Image, TouchableOpacity, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const interestData = [
  { id: '1', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '2', kind: 'Corporate customers', deposit: '2m', rate: '5.50%' },
  { id: '3', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '4', kind: 'Corporate customers', deposit: '6m', rate: '2.50%' },
  { id: '5', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '6', kind: 'Corporate customers', deposit: '8m', rate: '6.50%' },
  { id: '7', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '8', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '9', kind: 'Corporate customers', deposit: '7m', rate: '6.80%' },
  { id: '10', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
  { id: '11', kind: 'Individual customers', deposit: '12m', rate: '5.90%' },
  { id: '12', kind: 'Individual customers', deposit: '1m', rate: '4.50%' },
];

const InterestRateScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.kindCell]}>{item.kind}</Text>
      <Text style={[styles.cell, styles.depositCell]}>{item.deposit}</Text>
      <Text style={[styles.cell, styles.rateCell]}>{item.rate}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Main')} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Interest rate</Text>
      </View>
      <View style={styles.tableHeader}>
        <Text style={styles.tableHeaderText}>Interest kind</Text>
        <Text style={styles.tableHeaderText}>Deposit</Text>
        <Text style={styles.tableHeaderText}>Rate</Text>
      </View>
      <FlatList
        data={interestData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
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
    top: 3,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },
  tableHeaderText: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#8A8A8E',
  },
  listContent: {
    paddingHorizontal: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },
  cell: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  kindCell: {
    flex: 3,
    color: '#000000',
  },
  depositCell: {
    flex: 2,
    textAlign: 'center',
    color: '#000000',
  },
  rateCell: {
    flex: 1,
    textAlign: 'right',
    fontFamily: 'Poppins-SemiBold',
    color: '#4A37C2',
  },
});

export default InterestRateScreen;
