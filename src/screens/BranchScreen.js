import React, { useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView, StatusBar, TouchableOpacity, TextInput } from 'react-native';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';

const branchLocations = [
  { name: 'Bank 1656 Union Street', distance: '50 m' },
  { name: 'Bank Secaucus', distance: '1,2 km' },
  { name: 'Bank 1657 Riverside Drive', distance: '5,3 km' },
  { name: 'Bank Rutherford', distance: '70m' },
  { name: 'Bank 1656 Union Street', distance: '30m' },
  { name: 'Bank of America', distance: '10 km' },
  { name: 'Chase Bank', distance: '15 km' },
];

const BranchScreen = ({ navigation }) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['55%', '85%'], []);

  const mapPins = [
    { top: '20%', left: '25%' },
    { top: '35%', left: '60%' },
    { top: '50%', left: '30%' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Branch</Text>
      </View>
      <View style={styles.mapContainer}>
        <Image source={require('../assets/images/Map.png')} style={styles.mapImage} />
        {mapPins.map((pin, index) => (
          <Image key={index} source={require('../assets/icons/location.png')} style={[styles.mapPin, pin]} />
        ))}
      </View>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={styles.handleIndicator}
        backgroundStyle={styles.bottomSheetBackground}
      >
        <View style={styles.sheetHeader}>
            <View style={styles.searchContainer}>
                <Image source={require('../assets/icons/search.png')} style={styles.searchIcon} />
                <TextInput style={styles.searchInput} placeholder="Bank" />
                <Image source={require('../assets/icons/close.png')} style={styles.closeIcon} />
            </View>
        </View>
        <BottomSheetScrollView contentContainerStyle={styles.sheetContent}>
          {branchLocations.map((item, index) => (
            <TouchableOpacity key={index} style={styles.locationItem}>
              <Image source={require('../assets/icons/location.png')} style={styles.locationIcon} />
              <Text style={styles.locationName}>{item.name}</Text>
              <Text style={styles.locationDistance}>{item.distance}</Text>
            </TouchableOpacity>
          ))}
        </BottomSheetScrollView>
      </BottomSheet>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: '#F9F9F9',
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
  mapContainer: {
      width: '100%',
      height: '50%',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  mapPin: {
      position: 'absolute',
      width: 32,
      height: 32,
  },
  handleIndicator: {
      backgroundColor: '#E0E0E0',
      width: 48,
  },
  bottomSheetBackground: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
  },
  sheetHeader: {
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
      width: 20,
      height: 20,
      marginRight: 8,
  },
  searchInput: {
      flex: 1,
      height: 48,
      fontSize: 16,
      fontFamily: 'Poppins-Regular',
  },
  closeIcon: {
      width: 16,
      height: 16,
  },
  sheetContent: {
    paddingHorizontal: 24,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  locationIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  locationName: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000000',
  },
  locationDistance: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
  },
});

export default BranchScreen;
