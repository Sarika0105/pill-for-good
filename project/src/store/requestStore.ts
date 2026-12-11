import { create } from 'zustand';
import { DonationRequest } from '../types';
import { requestService } from '../services/requestService';

interface RequestState {
  requests: DonationRequest[];
  userRequests: DonationRequest[];
  loading: boolean;
  error: string | null;
  fetchRequests: () => Promise<void>;
  fetchUserRequests: (userId: string, role: 'donor' | 'ngo') => Promise<void>;
  createRequest: (request: Omit<DonationRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<void>;
  updateRequestStatus: (id: string, status: DonationRequest['status']) => Promise<void>;
}

const useRequestStore = create<RequestState>((set, get) => ({
  requests: [],
  userRequests: [],
  loading: false,
  error: null,
  
  fetchRequests: async () => {
    set({ loading: true, error: null });
    try {
      const requests = await requestService.getAllRequests();
      set({ requests, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch requests', loading: false });
    }
  },
  
  fetchUserRequests: async (userId, role) => {
    set({ loading: true, error: null });
    try {
      const userRequests = await requestService.getUserRequests(userId, role);
      set({ userRequests, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch user requests', loading: false });
    }
  },
  
  createRequest: async (request) => {
    set({ loading: true, error: null });
    try {
      const newRequest = await requestService.createRequest(request);
      set({ 
        requests: [...get().requests, newRequest],
        userRequests: [...get().userRequests, newRequest],
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to create request', loading: false });
    }
  },
  
  updateRequestStatus: async (id, status) => {
    set({ loading: true, error: null });
    try {
      const updatedRequest = await requestService.updateRequestStatus(id, status);
      
      set({ 
        requests: get().requests.map(r => r.id === id ? updatedRequest : r),
        userRequests: get().userRequests.map(r => r.id === id ? updatedRequest : r),
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to update request status', loading: false });
    }
  }
}));

export default useRequestStore;