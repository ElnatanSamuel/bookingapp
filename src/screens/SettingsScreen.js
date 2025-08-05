import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

const SettingsScreen = ({ navigation }) => {
    return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3629B7" />
      {/* Purple header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Setting</Text>
      </View>

      {/* White card section */}
      <View style={styles.contentWrapper}>
        {/* Avatar and name */}
        <View style={styles.topcontainer}>
        <View style={styles.avatarWrapper}>
          <Image source={require('../assets/images/Avatar.png')} style={styles.avatarImg} />
          <Text style={styles.userName}>Push Puttichai</Text>
        </View>

        <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
          {[
            { id: 'password', label: 'Password', screen: 'ChangePassword' },
            { id: 'touch', label: 'Touch ID' },
            { id: 'lang', label: 'Languages' },
            { id: 'info', label: 'App information', screen: 'AppInformation' },
          ].map(item => (
            <TouchableOpacity key={item.id} style={styles.row} onPress={() => item.screen && navigation.navigate(item.screen)}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Image source={require('../assets/icons/rightarrow.png')} style={styles.chevron} />
            </TouchableOpacity>
          ))}

          {/* Customer care row */}
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Customer care</Text>
            <Text style={styles.rowValue}>19008989</Text>
          </View>
        </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#3629B7',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: { padding: 8 },
  backArrow: { width: 18, height: 18, tintColor: '#fff', resizeMode: 'contain' },
  headerTitle: { color: '#fff', fontSize: 20, fontFamily: 'Poppins-SemiBold', marginLeft: 16, top: 2 },
  contentWrapper: {
    flex: 1,
    marginTop: -40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#fff',
    paddingTop: 56,
  },
  topcontainer: { flex: 1, top: -100 },
  avatarWrapper: { alignItems: 'center', marginBottom: 10 },
  avatarImg: { width: 100, height: 100, borderRadius: 50, marginBottom: 8 },
  userName: { fontSize: 14, color: '#3629B7', fontFamily: 'Poppins-SemiBold' },
  listContainer: { paddingHorizontal: 24 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  rowLabel: { fontSize: 14, color: '#000', fontFamily: 'Poppins-Regular' },
  chevron: { width: 14, height: 14, resizeMode: 'contain', tintColor: '#8A8A8E' },
  rowValue: { fontSize: 12, color: '#8A8A8E', fontFamily: 'Poppins-Regular' },
});

export default SettingsScreen;
