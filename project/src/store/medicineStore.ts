import { create } from 'zustand';
import { Medicine } from '../types';
import { medicineService } from '../services/medicineService';

interface MedicineState {
  medicines: Medicine[];
  userMedicines: Medicine[];
  loading: boolean;
  error: string | null;
  fetchMedicines: () => Promise<void>;
  fetchUserMedicines: (userId: string) => Promise<void>;
  addMedicine: (medicine: Omit<Medicine, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<void>;
  updateMedicine: (id: string, updates: Partial<Medicine>) => Promise<void>;
  deleteMedicine: (id: string) => Promise<void>;
}

const useMedicineStore = create<MedicineState>((set, get) => ({
  medicines: [],
  userMedicines: [],
  loading: false,
  error: null,
  
  fetchMedicines: async () => {
    set({ loading: true, error: null });
    try {
      const medicines = await medicineService.getAllMedicines();
      set({ medicines, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch medicines', loading: false });
    }
  },
  
  fetchUserMedicines: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const userMedicines = await medicineService.getUserMedicines(userId);
      set({ userMedicines, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch user medicines', loading: false });
    }
  },
  
  addMedicine: async (medicine) => {
    set({ loading: true, error: null });
    try {
      const newMedicine = await medicineService.addMedicine(medicine);
      set({ 
        medicines: [...get().medicines, newMedicine],
        userMedicines: [...get().userMedicines, newMedicine],
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to add medicine', loading: false });
    }
  },
  
  updateMedicine: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      const updatedMedicine = await medicineService.updateMedicine(id, updates);
      
      set({ 
        medicines: get().medicines.map(m => m.id === id ? updatedMedicine : m),
        userMedicines: get().userMedicines.map(m => m.id === id ? updatedMedicine : m),
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to update medicine', loading: false });
    }
  },
  
  deleteMedicine: async (id) => {
    set({ loading: true, error: null });
    try {
      await medicineService.deleteMedicine(id);
      
      set({ 
        medicines: get().medicines.filter(m => m.id !== id),
        userMedicines: get().userMedicines.filter(m => m.id !== id),
        loading: false 
      });
    } catch (error) {
      set({ error: 'Failed to delete medicine', loading: false });
    }
  }
}));

export default useMedicineStore;