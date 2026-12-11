import React, { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import MedicineCard from '../../components/MedicineCard';
import useMedicineStore from '../../store/medicineStore';
import useAuthStore from '../../store/authStore';
import useRequestStore from '../../store/requestStore';
import { Medicine } from '../../types';

const NGOMedicines: React.FC = () => {
  const { user } = useAuthStore();
  const { medicines, fetchMedicines, loading } = useMedicineStore();
  const { createRequest } = useRequestStore();
  
  const [filter, setFilter] = useState<Medicine['status'] | 'all'>('available');
  const [searchTerm, setSearchTerm] = useState('');
  const [requestMessage, setRequestMessage] = useState('');
  const [requestingMedicine, setRequestingMedicine] = useState<string | null>(null);
  
  useEffect(() => {
    fetchMedicines();
  }, []);
  
  // Filter medicines that are available
  const filteredMedicines = medicines.filter(medicine => {
    // First apply status filter
    if (filter !== 'all' && medicine.status !== filter) {
      return false;
    }
    
    // Then apply search term
    if (searchTerm && !medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !medicine.description.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  });
  
  const handleRequestMedicine = (medicineId: string) => {
    setRequestingMedicine(medicineId);
    setRequestMessage('');
  };
  
  const submitRequest = async () => {
    if (!user || !requestingMedicine) return;
    
    const medicine = medicines.find(m => m.id === requestingMedicine);
    if (!medicine) return;
    
    try {
      await createRequest({
        medicineId: requestingMedicine,
        ngoId: user.id,
        donorId: medicine.donorId,
        requestMessage
      });
      
      setRequestingMedicine(null);
      setRequestMessage('');
      alert('Request sent successfully!');
    } catch (error) {
      console.error('Failed to send request:', error);
      alert('Failed to send request. Please try again.');
    }
  };
  
  const cancelRequest = () => {
    setRequestingMedicine(null);
    setRequestMessage('');
  };
  
  if (!user || user.role !== 'ngo') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Unauthorized access. Please log in as an NGO.</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Available Medicines
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Browse available medicines and submit requests
          </p>
        </div>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white p-4 mb-6 rounded-md shadow-sm">
        <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center">
            <Filter className="h-5 w-5 mr-2 text-gray-500" />
            <span className="mr-2 text-sm font-medium text-gray-700">Status:</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="all">All</option>
              <option value="available">Available</option>
              <option value="requested">Requested</option>
              <option value="claimed">Claimed</option>
              <option value="delivered">Delivered</option>
            </select>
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
            <Search className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No medicines found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm 
              ? 'Try adjusting your search terms.' 
              : filter === 'all' 
                ? 'There are no medicines available at the moment.' 
                : `There are no ${filter} medicines at the moment.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMedicines.map((medicine) => (
            <MedicineCard 
              key={medicine.id} 
              medicine={medicine}
              actions={
                medicine.status === 'available' ? (
                  <button
                    onClick={() => handleRequestMedicine(medicine.id)}
                    className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Request Medicine
                  </button>
                ) : (
                  <div className="text-sm text-gray-500 italic text-center">
                    {medicine.status === 'requested' ? 'Already requested' : 
                     medicine.status === 'claimed' ? 'Claimed by an NGO' : 
                     'Already delivered'}
                  </div>
                )
              }
            />
          ))}
        </div>
      )}
      
      {/* Request Modal */}
      {requestingMedicine && (
        <div className="fixed inset-0 overflow-y-auto z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
          
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="px-4 pt-5 pb-4 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Request Medicine
              </h3>
              
              <div className="mt-4">
                <label htmlFor="requestMessage" className="block text-sm font-medium text-gray-700">
                  Message to donor (optional)
                </label>
                <textarea
                  id="requestMessage"
                  rows={4}
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Explain why you need this medicine and how it will be used..."
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>
            </div>
            
            <div className="px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                onClick={submitRequest}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Send Request
              </button>
              <button
                type="button"
                onClick={cancelRequest}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NGOMedicines;