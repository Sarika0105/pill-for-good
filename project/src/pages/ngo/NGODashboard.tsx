import React, { useEffect, useState } from 'react';
import useAuthStore from '../../store/authStore';
import DashboardStats from '../../components/DashboardStats';
import { DashboardStats as StatsType } from '../../types';
import { Link } from 'react-router-dom';
import { Search, List, MessageCircle } from 'lucide-react';

// Mock data for dashboard stats
const mockNGOStats: StatsType = {
  totalDonations: 18,
  activeDonations: 8,
  completedDonations: 10,
  pendingRequests: 5,
  impactScore: 92,
  monthlyActivity: [
    { month: 'Jan', count: 2 },
    { month: 'Feb', count: 3 },
    { month: 'Mar', count: 1 },
    { month: 'Apr', count: 2 },
    { month: 'May', count: 4 },
    { month: 'Jun', count: 3 },
    { month: 'Jul', count: 3 }
  ]
};

const NGODashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<StatsType>(mockNGOStats);
  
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
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            NGO Dashboard
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back, {user.name}! Here's an overview of your requests and impact.
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-3">
          <Link
            to="/ngo/medicines"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Search className="h-4 w-4 mr-2" />
            Find Medicines
          </Link>
          <Link
            to="/ngo/requests"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <List className="h-4 w-4 mr-2" />
            My Requests
          </Link>
          <Link
            to="/messages"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Messages
          </Link>
        </div>
      </div>
      
      <DashboardStats stats={stats} userRole="ngo" />
      
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            <div className="mt-4 border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {[1, 2, 3].map((item) => (
                  <li key={item} className="py-4">
                    <div className="flex space-x-3">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Request for Ibuprofen accepted
                        </p>
                        <p className="text-sm text-gray-500">
                          3 days ago
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Recently Available Medicines</h3>
            <div className="mt-4 border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {[1, 2, 3].map((item) => (
                  <li key={item} className="py-4">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Paracetamol - 50 tablets
                        </p>
                        <p className="text-sm text-gray-500">
                          Added 2 days ago
                        </p>
                      </div>
                      <Link
                        to="/ngo/medicines"
                        className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        View
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NGODashboard;