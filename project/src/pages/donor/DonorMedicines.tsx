import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import MedicineCard from '../../components/MedicineCard';
import useMedicineStore from '../../store/medicineStore';
import useAuthStore from '../../store/authStore';
import { Medicine } from '../../types';

const DonorMedicines: React.FC = () => {
  const { user } = useAuthStore();
  const { userMedicines, fetchUserMedicines, loading, deleteMedicine } = useMedicineStore();
  const [filter, setFilter] = useState<Medicine['status'] | 'all'>('all');
  
  useEffect(() => {
    if (user) {
      fetchUserMedicines(user.id);
    }
  }, [user]);
  
  const filteredMedicines = filter === 'all' 
    ? userMedicines 
    : userMedicines.filter(medicine => medicine.status === filter);
  
  const handleDeleteMedicine = async (id: string) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      await deleteMedicine(id);
    }
  };
  
  if (!user || user.role !== 'donor') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Unauthorized access. Please log in as a donor.</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            My Medicine Donations
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage all your listed medicines for donation
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Link
            to="/donor/medicines/add"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Medicine
          </Link>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white p-4 mb-6 rounded-md shadow-sm">
        <div className="flex items-center">
          <Filter className="h-5 w-5 mr-2 text-gray-500" />
          <span className="mr-4 text-sm font-medium text-gray-700">Filter by status:</span>
          <div className="flex space-x-2">
            {['all', 'available', 'requested', 'claimed', 'delivered'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  filter === status
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredMedicines.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <div className="flex justify-center">
            <Filter className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No medicines found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filter === 'all' 
              ? 'You haven\'t added any medicines yet.' 
              : `You don't have any medicines with ${filter} status.`}
          </p>
          {filter === 'all' && (
            <div className="mt-6">
              <Link
                to="/donor/medicines/add"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add New Medicine
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMedicines.map((medicine) => (
            <MedicineCard 
              key={medicine.id} 
              medicine={medicine}
              actions={
                <div className="flex justify-between">
                  <Link
                    to={`/donor/medicines/${medicine.id}`}
                    className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-800"
                  >
                    View Details
                  </Link>
                  
                  <button
                    onClick={() => handleDeleteMedicine(medicine.id)}
                    className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-800"
                    disabled={medicine.status !== 'available'}
                  >
                    Delete
                  </button>
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DonorMedicines;