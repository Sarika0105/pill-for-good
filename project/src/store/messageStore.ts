import { create } from 'zustand';
import { Message } from '../types';
import { messageService } from '../services/messageService';

interface MessageState {
  messages: Message[];
  conversations: { [key: string]: Message[] };
  loading: boolean;
  error: string | null;
  fetchUserMessages: (userId: string) => Promise<void>;
  fetchConversation: (userId: string, otherId: string) => Promise<void>;
  sendMessage: (message: Omit<Message, 'id' | 'createdAt' | 'read'>) => Promise<void>;
  markAsRead: (messageId: string) => Promise<void>;
}

const useMessageStore = create<MessageState>((set, get) => ({
  messages: [],
  conversations: {},
  loading: false,
  error: null,
  
  fetchUserMessages: async (userId) => {
    set({ loading: true, error: null });
    try {
      const messages = await messageService.getUserMessages(userId);
      set({ messages, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch messages', loading: false });
    }
  },
  
  fetchConversation: async (userId, otherId) => {
    set({ loading: true, error: null });
    try {
      const conversation = await messageService.getConversation(userId, otherId);
      set({ 
        conversations: { 
          ...get().conversations, 
          [otherId]: conversation 
        }, 
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to fetch conversation', loading: false });
    }
  },
  
  sendMessage: async (message) => {
    set({ loading: true, error: null });
    try {
      const newMessage = await messageService.sendMessage(message);
      
      // Update messages list
      set({ messages: [...get().messages, newMessage] });
      
      // Update conversation if it exists
      const otherId = message.senderId === newMessage.senderId 
        ? message.receiverId 
        : message.senderId;
        
      if (get().conversations[otherId]) {
        set({
          conversations: {
            ...get().conversations,
            [otherId]: [...get().conversations[otherId], newMessage]
          },
          loading: false
        });
      }
    } catch (error) {
      set({ error: 'Failed to send message', loading: false });
    }
  },
  
  markAsRead: async (messageId) => {
    try {
      await messageService.markAsRead(messageId);
      
      // Update in messages list
      set({ 
        messages: get().messages.map(m => 
          m.id === messageId ? { ...m, read: true } : m
        )
      });
      
      // Update in all conversations
      const updatedConversations = { ...get().conversations };
      
      Object.keys(updatedConversations).forEach(key => {
        updatedConversations[key] = updatedConversations[key].map(m => 
          m.id === messageId ? { ...m, read: true } : m
        );
      });
      
      set({ conversations: updatedConversations });
    } catch (error) {
      console.error('Failed to mark message as read:', error);
    }
  }
}));

export default useMessageStore;