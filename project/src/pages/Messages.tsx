import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, User } from 'lucide-react';
import useMessageStore from '../store/messageStore';
import useAuthStore from '../store/authStore';
import { Message, User as UserType } from '../types';
import { authService } from '../services/authService';
import { formatDistanceToNow } from 'date-fns';

const MessageItem: React.FC<{ message: Message; isOwnMessage: boolean }> = ({ message, isOwnMessage }) => {
  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${isOwnMessage ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>
        <p className="text-sm">{message.content}</p>
        <p className={`text-xs mt-1 ${isOwnMessage ? 'text-blue-100' : 'text-gray-500'}`}>
          {formatDistanceToNow(new Date(message.createdAt))} ago
        </p>
      </div>
    </div>
  );
};

const Messages: React.FC = () => {
  const { user } = useAuthStore();
  const { messages, conversations, fetchUserMessages, fetchConversation, sendMessage, markAsRead } = useMessageStore();
  
  const [searchParams] = useSearchParams();
  const specificDonorId = searchParams.get('donorId');
  
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Get all users this user has conversations with
  const conversationUsers = messages.reduce((acc: UserType[], message: Message) => {
    const otherUserId = message.senderId === user?.id ? message.receiverId : message.senderId;
    if (!acc.some(u => u.id === otherUserId)) {
      // In a real app, you'd fetch user details from an API
      // For now, we'll create a mock user object
      acc.push({
        id: otherUserId,
        name: `User ${otherUserId}`,
        email: `user${otherUserId}@example.com`,
        role: message.senderId === user?.id ? 'ngo' : 'donor',
        createdAt: new Date().toISOString()
      });
    }
    return acc;
  }, []);
  
  useEffect(() => {
    if (user) {
      fetchUserMessages(user.id);
    }
  }, [user]);
  
  useEffect(() => {
    if (specificDonorId && user) {
      // Try to find a user with this ID in our conversations
      const foundUser = conversationUsers.find(u => u.id === specificDonorId);
      
      if (foundUser) {
        setSelectedUser(foundUser);
      } else {
        // If not found in existing conversations, create a new one
        setSelectedUser({
          id: specificDonorId,
          name: `User ${specificDonorId}`,
          email: `user${specificDonorId}@example.com`,
          role: user.role === 'donor' ? 'ngo' : 'donor',
          createdAt: new Date().toISOString()
        });
      }
    }
  }, [specificDonorId, conversationUsers, user]);
  
  useEffect(() => {
    if (user && selectedUser) {
      fetchConversation(user.id, selectedUser.id);
    }
  }, [user, selectedUser]);
  
  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    // Mark unread messages as read
    if (selectedUser && user) {
      const currentConversation = conversations[selectedUser.id] || [];
      currentConversation.forEach(message => {
        if (!message.read && message.receiverId === user.id) {
          markAsRead(message.id);
        }
      });
    }
  }, [conversations, selectedUser]);
  
  const handleSendMessage = async () => {
    if (!user || !selectedUser || !newMessage.trim()) return;
    
    await sendMessage({
      senderId: user.id,
      receiverId: selectedUser.id,
      content: newMessage,
      read: false
    });
    
    setNewMessage('');
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Please log in to access messages</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Messages</h2>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden h-[calc(100vh-250px)]">
        <div className="flex h-full">
          {/* Conversations sidebar */}
          <div className="w-1/4 border-r border-gray-200 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Conversations</h3>
            </div>
            
            <ul className="divide-y divide-gray-200">
              {conversationUsers.length === 0 ? (
                <li className="p-4 text-sm text-gray-500">No conversations yet</li>
              ) : (
                conversationUsers.map(conversationUser => {
                  // Count unread messages from this user
                  const unreadCount = messages.filter(
                    m => m.senderId === conversationUser.id && 
                         m.receiverId === user.id && 
                         !m.read
                  ).length;
                  
                  return (
                    <li 
                      key={conversationUser.id}
                      className={`hover:bg-gray-50 cursor-pointer ${
                        selectedUser?.id === conversationUser.id ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => setSelectedUser(conversationUser)}
                    >
                      <div className="flex items-center px-4 py-4 sm:px-6">
                        <div className="min-w-0 flex-1 flex items-center">
                          <div className="flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                              <User className="h-6 w-6 text-gray-500" />
                            </div>
                          </div>
                          <div className="min-w-0 flex-1 px-4">
                            <div>
                              <p className="text-sm font-medium text-blue-600 truncate">
                                {conversationUser.name}
                              </p>
                              <p className="mt-1 text-xs text-gray-500 truncate">
                                {conversationUser.role.toUpperCase()}
                              </p>
                            </div>
                          </div>
                          {unreadCount > 0 && (
                            <div className="ml-2 flex-shrink-0">
                              <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-500 text-white text-xs">
                                {unreadCount}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
          
          {/* Message area */}
          <div className="w-3/4 flex flex-col">
            {selectedUser ? (
              <>
                {/* Selected user header */}
                <div className="p-4 border-b border-gray-200 flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                    <User className="h-6 w-6 text-gray-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{selectedUser.name}</p>
                    <p className="text-xs text-gray-500">{selectedUser.role.toUpperCase()}</p>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                  {conversations[selectedUser.id]?.length ? (
                    conversations[selectedUser.id].map(message => (
                      <MessageItem 
                        key={message.id} 
                        message={message} 
                        isOwnMessage={message.senderId === user.id} 
                      />
                    ))
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-gray-500">No messages yet. Send a message to start the conversation.</p>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Message input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex rounded-md shadow-sm">
                    <textarea
                      rows={2}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="block w-full border-gray-300 rounded-l-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Type a message..."
                    ></textarea>
                    <button
                      type="button"
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-r-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <User className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No conversation selected</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Select a conversation from the sidebar or start a new one.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;