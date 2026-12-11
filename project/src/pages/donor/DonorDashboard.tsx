import React, { useEffect, useState } from 'react';
import useAuthStore from '../../store/authStore';
import DashboardStats from '../../components/DashboardStats';
import { DashboardStats as StatsType } from '../../types';
import { Link } from 'react-router-dom';
import { Plus, List, MessageCircle } from 'lucide-react';

// Mock data for dashboard stats
const mockDonorStats: StatsType = {
  totalDonations: 12,
  activeDonations: 5,
  completedDonations: 7,
  pendingRequests: 3,
  impactScore: 85,
  monthlyActivity: [
    { month: 'Jan', count: 1 },
    { month: 'Feb', count: 2 },
    { month: 'Mar', count: 1 },
    { month: 'Apr', count: 0 },
    { month: 'May', count: 3 },
    { month: 'Jun', count: 2 },
    { month: 'Jul', count: 3 }
  ]
};

const DonorDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<StatsType>(mockDonorStats);
  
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
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Donor Dashboard
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back, {user.name}! Here's an overview of your donations and impact.
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-3">
          <Link
            to="/donor/medicines/add"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Donation
          </Link>
          <Link
            to="/donor/medicines"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <List className="h-4 w-4 mr-2" />
            My Donations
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
      
      <DashboardStats stats={stats} userRole="donor" />
      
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
                          New request received for Paracetamol
                        </p>
                        <p className="text-sm text-gray-500">
                          2 days ago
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
            <h3 className="text-lg font-medium text-gray-900">Pending Requests</h3>
            <div className="mt-4 border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {[1, 2].map((item) => (
                  <li key={item} className="py-4">
                    <div className="flex space-x-3">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Care NGO requested Ibuprofen
                        </p>
                        <p className="text-sm text-gray-500">
                          3 days ago
                        </p>
                      </div>
                      <div className="flex-shrink-0 flex">
                        <button
                          type="button"
                          className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="ml-2 inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          Decline
                        </button>
                      </div>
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

export default DonorDashboard;