import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import useRequestStore from '../../store/requestStore';
import useMedicineStore from '../../store/medicineStore';
import useAuthStore from '../../store/authStore';
import { formatDistanceToNow } from 'date-fns';

const NGORequests: React.FC = () => {
  const { user } = useAuthStore();
  const { userRequests, fetchUserRequests, loading } = useRequestStore();
  const { medicines, fetchMedicines } = useMedicineStore();
  
  useEffect(() => {
    if (user) {
      fetchUserRequests(user.id, 'ngo');
      fetchMedicines();
    }
  }, [user]);
  
  // Helper to get medicine details for a request
  const getMedicineForRequest = (medicineId: string) => {
    return medicines.find(m => m.id === medicineId);
  };
  
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
            My Medicine Requests
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track the status of your medicine requests
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Link
            to="/ngo/medicines"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Find More Medicines
          </Link>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : userRequests.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <div className="flex justify-center">
            <Clock className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No requests yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            You haven't made any medicine requests yet.
          </p>
          <div className="mt-6">
            <Link
              to="/ngo/medicines"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              Find Medicines
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {userRequests.map((request) => {
              const medicine = getMedicineForRequest(request.medicineId);
              
              return (
                <li key={request.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="sm:flex sm:items-center sm:justify-start">
                        <p className="font-medium text-blue-600 truncate">
                          {medicine?.name || 'Unknown Medicine'}
                        </p>
                        <div className="ml-2 flex-shrink-0">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(request.status)}`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-2 flex-shrink-0 flex">
                        <Link
                          to={`/messages?donorId=${request.donorId}`}
                          className="font-medium text-blue-600 hover:text-blue-500"
                        >
                          Message Donor
                        </Link>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">
                          {medicine ? (
                            <>
                              Quantity: {medicine.quantity} {medicine.unit}
                            </>
                          ) : 'Details unavailable'}
                        </p>
                        {request.requestMessage && (
                          <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                            Your message: "{request.requestMessage}"
                          </p>
                        )}
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        <p>
                          Requested {formatDistanceToNow(new Date(request.createdAt))} ago
                        </p>
                      </div>
                    </div>
                    {/* Show different buttons based on status */}
                    {request.status === 'accepted' && (
                      <div className="mt-4 flex justify-end">
                        <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-md">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Request Accepted
                        </span>
                      </div>
                    )}
                    {request.status === 'rejected' && (
                      <div className="mt-4 flex justify-end">
                        <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-red-700 bg-red-100 rounded-md">
                          <XCircle className="h-4 w-4 mr-1" />
                          Request Rejected
                        </span>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NGORequests;