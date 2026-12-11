import React from 'react';
import { Calendar, Pill, Package, Clock } from 'lucide-react';
import { Medicine } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface MedicineCardProps {
  medicine: Medicine;
  actions?: React.ReactNode;
}

const getStatusColor = (status: Medicine['status']) => {
  switch (status) {
    case 'available':
      return 'bg-green-100 text-green-800';
    case 'requested':
      return 'bg-yellow-100 text-yellow-800';
    case 'claimed':
      return 'bg-blue-100 text-blue-800';
    case 'delivered':
      return 'bg-purple-100 text-purple-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const MedicineCard: React.FC<MedicineCardProps> = ({ medicine, actions }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Image container */}
      <div className="relative h-48 bg-gray-200">
        {medicine.image ? (
          <img
            src={medicine.image}
            alt={medicine.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-50">
            <Pill className="h-16 w-16 text-blue-500" />
          </div>
        )}
        
        {/* Status badge */}
        <div className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(medicine.status)}`}>
          {medicine.status.charAt(0).toUpperCase() + medicine.status.slice(1)}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{medicine.name}</h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{medicine.description}</p>
        
        <div className="mt-4 space-y-2">
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="h-4 w-4 mr-2" />
            <span>Expires: {new Date(medicine.expiryDate).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Package className="h-4 w-4 mr-2" />
            <span>Quantity: {medicine.quantity} {medicine.unit}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-2" />
            <span>Posted {formatDistanceToNow(new Date(medicine.createdAt))} ago</span>
          </div>
        </div>
        
        {actions && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineCard;