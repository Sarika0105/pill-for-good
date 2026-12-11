import { DonationRequest } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { medicineService } from './medicineService';

// Mock requests database
let REQUESTS: DonationRequest[] = [
  {
    id: '1',
    medicineId: '3',
    ngoId: '2',
    donorId: '1',
    status: 'pending',
    requestMessage: 'We need this medicine for our rural healthcare program.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const requestService = {
  // Get all requests
  getAllRequests: async (): Promise<DonationRequest[]> => {
    await delay(500);
    return [...REQUESTS];
  },
  
  // Get requests for a specific user (donor or NGO)
  getUserRequests: async (userId: string, role: 'donor' | 'ngo'): Promise<DonationRequest[]> => {
    await delay(500);
    
    if (role === 'donor') {
      return REQUESTS.filter(r => r.donorId === userId);
    } else {
      return REQUESTS.filter(r => r.ngoId === userId);
    }
  },
  
  // Create a new request
  createRequest: async (requestData: Omit<DonationRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<DonationRequest> => {
    await delay(700);
    
    const now = new Date().toISOString();
    const newRequest: DonationRequest = {
      id: uuidv4(),
      ...requestData,
      status: 'pending',
      createdAt: now,
      updatedAt: now
    };
    
    REQUESTS.push(newRequest);
    
    // Update medicine status to 'requested'
    await medicineService.updateMedicine(requestData.medicineId, { status: 'requested' });
    
    return newRequest;
  },
  
  // Update a request status
  updateRequestStatus: async (id: string, status: DonationRequest['status']): Promise<DonationRequest> => {
    await delay(700);
    
    const index = REQUESTS.findIndex(r => r.id === id);
    
    if (index === -1) {
      throw new Error('Request not found');
    }
    
    const updatedRequest = {
      ...REQUESTS[index],
      status,
      updatedAt: new Date().toISOString()
    };
    
    REQUESTS[index] = updatedRequest;
    
    // Update medicine status based on request status
    if (status === 'accepted') {
      await medicineService.updateMedicine(updatedRequest.medicineId, { status: 'claimed' });
    } else if (status === 'completed') {
      await medicineService.updateMedicine(updatedRequest.medicineId, { status: 'delivered' });
    } else if (status === 'rejected') {
      await medicineService.updateMedicine(updatedRequest.medicineId, { status: 'available' });
    }
    
    return updatedRequest;
  },
  
  // Get a single request by ID
  getRequestById: async (id: string): Promise<DonationRequest | null> => {
    await delay(300);
    const request = REQUESTS.find(r => r.id === id);
    return request || null;
  }
};