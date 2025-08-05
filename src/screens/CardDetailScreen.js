import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';

const DetailRow = ({ label, value, valueColor }) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={[styles.detailValue, { color: valueColor || '#3629B7' }]}>{value}</Text>
  </View>
);

const CardDetailScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Card</Text>
      </View>
      <View style={styles.content}>
        <DetailRow label="Name" value="Push Puttichai" />
        <DetailRow label="Card number" value="**** **** 9018" />
        <DetailRow label="Valid from" value="10/15" />
        <DetailRow label="Good thru" value="10/20" />
        <DetailRow label="Available balance" value="$10,000" />
      </View>
      <TouchableOpacity style={styles.deleteButton}>
        <Text style={styles.deleteButtonText}>Delete card</Text>
      </TouchableOpacity>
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
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#fff',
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
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  detailLabel: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#8A8A8E',
  },
  detailValue: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  deleteButton: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  deleteButtonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#E94A63',
  },
});

export default CardDetailScreen;
