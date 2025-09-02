import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScaledSheet, moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { RFValue } from 'react-native-responsive-fontsize';

const GroupChatScreen = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const user = auth().currentUser;

  const fetchMessages = useCallback(() => {
    return firestore()
      .collection('groupChats')
      .doc('global')
      .collection('messages')
      .orderBy('timestamp', 'desc')
      .onSnapshot(snapshot => {
        const fetched = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setMessages(fetched);
      });
  }, []);

  useEffect(() => {
    const unsubscribe = fetchMessages();
    return () => unsubscribe();
  }, [fetchMessages]);

  const sendMessage = async () => {
    if (text.trim() === '') return;

    await firestore()
      .collection('groupChats')
      .doc('global')
      .collection('messages')
      .add({
        text,
        senderId: user.uid,
        senderName: user.displayName || user.email,
        timestamp: firestore.FieldValue.serverTimestamp(),
      });

    setText('');
  };

  const renderItem = ({ item }) => {
    const isOwnMessage = item.senderId === user.uid;
    const bubbleStyle = isOwnMessage ? styles.ownBubble : styles.otherBubble;
    const textColor = isOwnMessage ? styles.whiteText : styles.blackText;

    return (
      <View style={[styles.messageBubble, bubbleStyle]}>
        {!isOwnMessage && <Text style={styles.sender}>{item.senderName}</Text>}
        <Text style={[styles.messageText, textColor]}>
          {item.text || ''}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={moderateScale(90)}
    >
      <SafeAreaView style={styles.safeArea}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.inner}>
            <FlatList
              data={messages}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              inverted
              contentContainerStyle={styles.chatContent}
            />

            <View style={styles.inputContainer}>
              <TextInput
                value={text}
                onChangeText={setText}
                placeholder="Type your message"
                placeholderTextColor="#aaa"
                style={styles.input}
              />
              <TouchableOpacity
                onPress={sendMessage}
                style={styles.sendButton}
                accessibilityRole="button"
              >
                <Icon name="send" size={moderateScale(22)} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default GroupChatScreen;

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  safeArea: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
  },
  chatContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: '10@ms', //moderateScale scales horizantal and vertical
    borderRadius: '12@ms',
    marginVertical: '6@vs', // verticalScale scales based on height
    marginHorizontal: '10@s',
  },
  ownBubble: {
    backgroundColor: '#0D47A1',
    alignSelf: 'flex-end',
  },
  otherBubble: {
    backgroundColor: '#e0e0e0',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: RFValue(12),
  },
  whiteText: {
    color: '#fff',
  },
  blackText: {
    color: '#333',
  },
  sender: {
    fontSize: RFValue(10), //responsive font size
    color: '#555',
    marginBottom: '2@vs',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: '10@ms',
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    padding: '10@ms',
    fontSize: RFValue(15),
    backgroundColor: '#f1f1f1',
    borderRadius: '20@ms',
    marginRight: '8@ms',
  },
  sendButton: {
    backgroundColor: '#0D47A1',
    padding: '10@ms',
    borderRadius: '50@ms',
  },
});
