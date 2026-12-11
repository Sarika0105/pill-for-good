import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { Gift, Users, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { DashboardStats as StatsType } from '../types';

interface DashboardStatsProps {
  stats: StatsType;
  userRole: 'donor' | 'ngo';
}

const StatsCard = ({ 
  title, 
  value, 
  icon, 
  color 
}: { 
  title: string; 
  value: number | string; 
  icon: React.ReactNode; 
  color: string;
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-5 flex items-center`}>
      <div className={`p-3 rounded-full ${color}`}>
        {icon}
      </div>
      <div className="ml-5">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
};

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats, userRole }) => {
  const isDonor = userRole === 'donor';
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title={isDonor ? "Total Donations" : "Total Requests"} 
          value={stats.totalDonations}
          icon={<Gift className="h-6 w-6 text-white" />}
          color="bg-blue-500"
        />
        
        <StatsCard 
          title={isDonor ? "Active Donations" : "Active Requests"} 
          value={stats.activeDonations} 
          icon={<Clock className="h-6 w-6 text-white" />}
          color="bg-yellow-500"
        />
        
        <StatsCard 
          title={isDonor ? "Completed Donations" : "Fulfilled Requests"} 
          value={stats.completedDonations} 
          icon={<CheckCircle className="h-6 w-6 text-white" />}
          color="bg-green-500"
        />
        
        <StatsCard 
          title="Impact Score" 
          value={stats.impactScore} 
          icon={<TrendingUp className="h-6 w-6 text-white" />}
          color="bg-purple-500"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">
            {isDonor ? "Monthly Donations" : "Monthly Activity"}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={stats.monthlyActivity}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3B82F6" 
                  activeDot={{ r: 8 }} 
                  name={isDonor ? "Donations" : "Requests"}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">
            {isDonor ? "Donation Status" : "Request Status"}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { name: 'Available', value: stats.activeDonations },
                  { name: 'Pending', value: stats.pendingRequests },
                  { name: 'Completed', value: stats.completedDonations }
                ]}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8B5CF6" name="Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;