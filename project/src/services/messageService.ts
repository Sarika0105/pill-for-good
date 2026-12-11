import { Message } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Mock messages database
let MESSAGES: Message[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    medicineId: '3',
    requestId: '1',
    content: 'Hello, I\'m interested in the Ibuprofen you listed. Is it still available?',
    read: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '2',
    medicineId: '3',
    requestId: '1',
    content: 'Yes, it\'s still available. When would you like to collect it?',
    read: true,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    senderId: '2',
    receiverId: '1',
    medicineId: '3',
    requestId: '1',
    content: 'I can arrange pickup next week. Would that work for you?',
    read: false,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const messageService = {
  // Get messages for a user
  getUserMessages: async (userId: string): Promise<Message[]> => {
    await delay(500);
    return MESSAGES.filter(m => m.senderId === userId || m.receiverId === userId);
  },
  
  // Get conversation between two users
  getConversation: async (userId: string, otherId: string): Promise<Message[]> => {
    await delay(500);
    return MESSAGES.filter(
      m => (m.senderId === userId && m.receiverId === otherId) || 
           (m.senderId === otherId && m.receiverId === userId)
    ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  },
  
  // Send a new message
  sendMessage: async (messageData: Omit<Message, 'id' | 'createdAt' | 'read'>): Promise<Message> => {
    await delay(500);
    
    const newMessage: Message = {
      id: uuidv4(),
      ...messageData,
      read: false,
      createdAt: new Date().toISOString()
    };
    
    MESSAGES.push(newMessage);
    return newMessage;
  },
  
  // Mark a message as read
  markAsRead: async (messageId: string): Promise<void> => {
    await delay(300);
    
    const index = MESSAGES.findIndex(m => m.id === messageId);
    
    if (index !== -1) {
      MESSAGES[index] = { ...MESSAGES[index], read: true };
    }
  }
};