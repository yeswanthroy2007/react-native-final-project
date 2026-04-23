import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator
} from 'react-native';
import { useWorkout } from '../context/WorkoutContext';
import { Colors, Spacing, Typography } from '../utils/theme';
import { Send, Bot, User as UserIcon } from 'lucide-react-native';
import { useHeaderHeight } from '@react-navigation/elements';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

// ⚠️ IMPORTANT: Get your free API key at https://aistudio.google.com/
const GEMINI_API_KEY = "AIzaSyBQA-Z_xgCXp9hriLk9n10i5HMzBpG9X7Y"; 

const generateContextPrompt = (workouts: any) => {
  const recent = workouts.slice(0, 5).map((w: any) => `${w.name}: ${w.sets}x${w.reps} @ ${w.weight}kg`).join(', ');
  return `You are an elite AI personal trainer. Keep answers extremely short, punchy, and highly motivational. The user's recent workouts: [${recent || 'None yet'}]. Answer the user's prompt directly.`;
};

export const AIScreen = () => {
  const { workouts } = useWorkout();
  const headerHeight = useHeaderHeight();
  
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hey! I'm your AI Fitness Coach. Looking at your history, what are we working on today?", isUser: false }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    setInputText('');
    
    // Add User Message
    const userMsg: Message = { id: Date.now().toString(), text: userText, isUser: true };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // 1. Build Payload for Gemini
      const systemContext = generateContextPrompt(workouts);
      const payload = {
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemContext}\n\nUser Question: ${userText}` }]
          }
        ]
      };

      // 2. Network Request
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      
      // 3. Parse Response
      if (data.error) throw new Error(data.error.message || "API Error");
      
      const aiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't compute that.";
      
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        text: aiResponseText, 
        isUser: false 
      }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        text: "Error: Please make sure you pasted a valid Google Gemini API Key in the AIScreen.tsx file!", 
        isUser: false 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    return (
      <View style={[styles.messageBubble, item.isUser ? styles.userBubble : styles.aiBubble]}>
        {!item.isUser && <Bot color={Colors.primary} size={20} style={{ marginRight: Spacing.s }} />}
        <Text style={[styles.messageText, item.isUser ? styles.userText : styles.aiText]}>
          {item.text}
        </Text>
        {item.isUser && <UserIcon color={Colors.surface} size={20} style={{ marginLeft: Spacing.s }} />}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : headerHeight + 20}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {isTyping && (
        <View style={styles.typingIndicator}>
          <ActivityIndicator color={Colors.primary} size="small" />
          <Text style={styles.typingText}>Coach is thinking...</Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask your AI coach..."
          placeholderTextColor={Colors.textSecondary}
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity 
          style={[styles.sendButton, !inputText.trim() && { opacity: 0.5 }]} 
          onPress={sendMessage}
          disabled={!inputText.trim() || isTyping}
        >
          <Send color={Colors.surface} size={20} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  chatList: {
    padding: Spacing.m,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: Spacing.m,
    borderRadius: 16,
    marginVertical: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  userBubble: {
    backgroundColor: Colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: Colors.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.outline,
  },
  messageText: {
    ...Typography.body,
    flexShrink: 1,
  },
  userText: {
    color: Colors.surface,
  },
  aiText: {
    color: Colors.onSurface,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
  },
  typingText: {
    ...Typography.caption,
    marginLeft: Spacing.s,
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: Spacing.m,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : Spacing.m,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.outline,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    color: Colors.onBackground,
    borderRadius: 20,
    paddingHorizontal: Spacing.m,
    paddingVertical: Spacing.s,
    maxHeight: 100,
    minHeight: 40,
    marginRight: Spacing.s,
    borderWidth: 1,
    borderColor: Colors.outline,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
