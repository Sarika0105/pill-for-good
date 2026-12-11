import { Medicine } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Mock medicines database
let MEDICINES: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol',
    description: 'Pain reliever and fever reducer',
    expiryDate: '2024-12-31',
    quantity: 50,
    unit: 'tablets',
    donorId: '1',
    status: 'available',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    image: 'https://images.pexels.com/photos/159211/headache-pain-pills-medication-159211.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '2',
    name: 'Amoxicillin',
    description: 'Antibiotic used to treat various bacterial infections',
    expiryDate: '2025-06-30',
    quantity: 30,
    unit: 'capsules',
    donorId: '1',
    status: 'available',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
    updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    image: 'https://images.pexels.com/photos/139398/himalayas-mountains-nepal-himalaya-139398.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '3',
    name: 'Ibuprofen',
    description: 'Anti-inflammatory drug for pain relief',
    expiryDate: '2025-03-15',
    quantity: 40,
    unit: 'tablets',
    donorId: '1',
    status: 'requested',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),  // 2 days ago (updated)
    image: 'https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const medicineService = {
  // Get all medicines
  getAllMedicines: async (): Promise<Medicine[]> => {
    await delay(500);
    return [...MEDICINES];
  },
  
  // Get medicines for a specific user (donor)
  getUserMedicines: async (userId: string): Promise<Medicine[]> => {
    await delay(500);
    return MEDICINES.filter(m => m.donorId === userId);
  },
  
  // Add a new medicine
  addMedicine: async (medicineData: Omit<Medicine, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Medicine> => {
    await delay(700);
    
    const now = new Date().toISOString();
    const newMedicine: Medicine = {
      id: uuidv4(),
      ...medicineData,
      status: 'available',
      createdAt: now,
      updatedAt: now
    };
    
    MEDICINES.push(newMedicine);
    return newMedicine;
  },
  
  // Update a medicine
  updateMedicine: async (id: string, updates: Partial<Medicine>): Promise<Medicine> => {
    await delay(700);
    
    const index = MEDICINES.findIndex(m => m.id === id);
    
    if (index === -1) {
      throw new Error('Medicine not found');
    }
    
    const updatedMedicine = {
      ...MEDICINES[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    MEDICINES[index] = updatedMedicine;
    return updatedMedicine;
  },
  
  // Delete a medicine
  deleteMedicine: async (id: string): Promise<void> => {
    await delay(700);
    MEDICINES = MEDICINES.filter(m => m.id !== id);
  },
  
  // Get a single medicine by ID
  getMedicineById: async (id: string): Promise<Medicine | null> => {
    await delay(300);
    const medicine = MEDICINES.find(m => m.id === id);
    return medicine || null;
  }
};