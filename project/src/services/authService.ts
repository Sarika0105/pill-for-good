import { User, UserRole } from '../types';

// Load existing users from localStorage or use default mock data
const loadInitialUsers = (): Map<string, User> => {
  const storedUsers = localStorage.getItem('registeredUsers');
  if (storedUsers) {
    return new Map(JSON.parse(storedUsers));
  }
  
  return new Map<string, User>([
    ['donor@example.com', {
      id: '1',
      email: 'donor@example.com',
      name: 'John Donor',
      role: 'donor',
      createdAt: new Date().toISOString(),
      profilePicture: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'
    }],
    ['ngo@example.com', {
      id: '2',
      email: 'ngo@example.com',
      name: 'Care NGO',
      role: 'ngo',
      createdAt: new Date().toISOString(),
      profilePicture: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600'
    }]
  ]);
};

// Load existing passwords from localStorage or use default mock data
const loadInitialPasswords = (): Map<string, string> => {
  const storedPasswords = localStorage.getItem('registeredPasswords');
  if (storedPasswords) {
    return new Map(JSON.parse(storedPasswords));
  }
  
  return new Map<string, string>([
    ['donor@example.com', 'password123'],
    ['ngo@example.com', 'password123']
  ]);
};

// Initialize with persisted data
const USERS = loadInitialUsers();
const PASSWORDS = loadInitialPasswords();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to persist users and passwords
const persistData = () => {
  localStorage.setItem('registeredUsers', JSON.stringify(Array.from(USERS.entries())));
  localStorage.setItem('registeredPasswords', JSON.stringify(Array.from(PASSWORDS.entries())));
};

export const authService = {
  // Mock login function
  login: async (email: string, password: string, role: UserRole): Promise<User> => {
    // Simulate API delay
    await delay(800);
    
    const user = USERS.get(email);
    const storedPassword = PASSWORDS.get(email);
    
    if (!user || storedPassword !== password || user.role !== role) {
      throw new Error('Invalid credentials');
    }
    
    // Save to local storage to persist login
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  },
  
  // Mock register function
  register: async (userData: Partial<User>, password: string): Promise<User> => {
    // Simulate API delay
    await delay(800);
    
    // Check if email already exists
    if (USERS.has(userData.email!)) {
      throw new Error('Email already registered');
    }
    
    // Create new user
    const newUser: User = {
      id: String(USERS.size + 1),
      email: userData.email!,
      name: userData.name!,
      role: userData.role!,
      createdAt: new Date().toISOString(),
      profilePicture: userData.profilePicture
    };
    
    // Add to mock database
    USERS.set(userData.email!, newUser);
    PASSWORDS.set(userData.email!, password);
    
    // Persist the updated users and passwords
    persistData();
    
    // Save to local storage for current session
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return newUser;
  },
  
  // Mock logout function
  logout: () => {
    localStorage.removeItem('user');
  },
  
  // Get current user from local storage
  getCurrentUser: (): User | null => {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      return JSON.parse(userJson);
    }
    return null;
  }
};