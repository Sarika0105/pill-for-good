export type UserRole = 'donor' | 'ngo';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  profilePicture?: string;
}

export interface DonorProfile extends User {
  role: 'donor';
  address?: string;
  phone?: string;
  donationsMade: number;
  bio?: string;
}

export interface NGOProfile extends User {
  role: 'ngo';
  organizationName: string;
  registrationNumber: string;
  address?: string;
  phone?: string;
  requestsFulfilled: number;
  description?: string;
  website?: string;
}

export type MedicineStatus = 'available' | 'requested' | 'claimed' | 'delivered';

export interface Medicine {
  id: string;
  name: string;
  description: string;
  expiryDate: string;
  quantity: number;
  unit: string;
  donorId: string;
  status: MedicineStatus;
  createdAt: string;
  updatedAt: string;
  image?: string;
}

export interface DonationRequest {
  id: string;
  medicineId: string;
  ngoId: string;
  donorId: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  requestMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  medicineId?: string;
  requestId?: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (userData: Partial<User>, password: string) => Promise<void>;
  logout: () => void;
}

export interface DashboardStats {
  totalDonations: number;
  activeDonations: number;
  completedDonations: number;
  pendingRequests: number;
  impactScore: number; // Calculated based on donations/requests
  monthlyActivity: Array<{month: string, count: number}>;
}