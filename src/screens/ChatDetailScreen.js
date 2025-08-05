import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  FlatList,
  TextInput,
} from 'react-native';

const sampleMessages = [
  {
    id: '1',
    text: 'Did you attempt transaction on debit card ending in 0000 at Mechan1 in NJ for $1,200?\nReply YES or NO',
    type: 'incoming',
    date: '8/10/2018',
  },
  {
    id: '2',
    text: 'Yes',
    type: 'outgoing',
    date: '8/10/2018',
  },
  {
    id: '3',
    text: 'Bank of America : 256486 is your authorization code which expires in 10 minutes. If you didn\'t request the code.\nCall : 18008988 for assistance',
    type: 'incoming',
    date: '8/10/2018',
  },
  {
    id: '4',
    text: 'Thanks!',
    type: 'outgoing',
    date: '8/10/2018',
  },
];

const ChatDetailScreen = ({ route, navigation }) => {
  const { title } = route.params ?? { title: 'Chat' };
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(sampleMessages);
  const flatListRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      text: input.trim(),
      type: 'outgoing',
      date: new Date().toLocaleDateString('en-US'),
    };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 50);
  };

  const renderItem = ({ item, index }) => {
    // date separator
    const showDate = index === 0 || messages[index - 1].date !== item.date;
    return (
      <>
        {showDate && (
          <Text style={styles.dateText}>{item.date}</Text>
        )}
        <View style={[styles.bubble, item.type === 'incoming' ? styles.incoming : styles.outgoing]}
        >
          <Text style={[styles.messageText, item.type === 'incoming' ? styles.incomingText : styles.outgoingText]}>
            {item.text}
          </Text>
        </View>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Main")} style={styles.backButton}>
          <Image source={require('../assets/icons/backarrow.png')} style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatContainer}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Type something...."
          placeholderTextColor="#8A8A8E"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={[styles.sendButton, input.trim() && styles.sendButtonActive]} onPress={handleSend} disabled={!input.trim()}>
          <Text style={[styles.sendArrow, input.trim() && styles.sendArrowActive]}>→</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: { padding: 8 },
  backArrow: { width: 18, height: 18, resizeMode: 'contain', tintColor: '#000' },
  headerTitle: { fontSize: 20, fontFamily: 'Poppins-SemiBold', color: '#000', marginLeft: 16, top: 2 },
  chatContainer: { paddingHorizontal: 24, paddingBottom: 20 },
  dateText: {
    alignSelf: 'center',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#8A8A8E',
    marginVertical: 8,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
  },
  incoming: { backgroundColor: '#F0F1FF', alignSelf: 'flex-start' },
  outgoing: { backgroundColor: '#3629B7', alignSelf: 'flex-end' },
  messageText: { fontSize: 14, lineHeight: 20 },
  incomingText: { color: '#000', fontFamily: 'Poppins-Regular' },
  outgoingText: { color: '#fff', fontFamily: 'Poppins-Regular' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  textInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F1FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  sendArrow: { fontSize: 18, color: '#3629B7', marginTop: -2 },
  sendButtonActive: { backgroundColor: '#3629B7' },
  sendArrowActive: { color: '#fff' },
});

export default ChatDetailScreen;
