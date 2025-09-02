import React from 'react';
import { Vehicle } from '../types/vehicle';
import { Edit, Trash2, Calendar, Gauge, Fuel, Settings, Star, Sparkles } from 'lucide-react';
import { formatPrice, formatMileage } from '../utils/currency';

interface AdminVehicleCardProps {
  vehicle: Vehicle;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
  onToggleNew: () => void;
}

export const AdminVehicleCard: React.FC<AdminVehicleCardProps> = ({
  vehicle,
  onEdit,
  onDelete,
  onToggleFeatured,
  onToggleNew
}) => {
  const handleToggleNew = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Toggle new for vehicle:', vehicle.id);
    onToggleNew();
  };

  const handleToggleFeatured = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Toggle featured for vehicle:', vehicle.id);
    onToggleFeatured();
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Edit vehicle:', vehicle.id);
    onEdit();
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Delete vehicle:', vehicle.id);
    onDelete();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={vehicle.photos[0] || 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg'}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col space-y-1">
          {vehicle.isNew && (
            <div className="bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>NOUVEAU</span>
            </div>
          )}
          {vehicle.isFeatured && (
            <div className="bg-orange-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Star className="h-3 w-3" />
              <span>VEDETTE</span>
            </div>
          )}
          <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-lg text-sm">
            {vehicle.photos.length} photo{vehicle.photos.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-xl font-bold text-orange-500">
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-lg">
            {vehicle.year}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-4">
          <div className="flex items-center space-x-1">
            <Gauge className="h-4 w-4" />
            <span>{formatMileage(vehicle.mileage)} km</span>
          </div>
          <div className="flex items-center space-x-1">
            <Fuel className="h-4 w-4" />
            <span>{vehicle.fuel}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Settings className="h-4 w-4" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{vehicle.color}</span>
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex space-x-2">
            <button
              onClick={handleToggleNew}
              className={`flex-1 font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm ${
                vehicle.isNew
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-green-100 hover:bg-green-200 text-green-700'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{vehicle.isNew ? 'Nouveau' : 'Marquer nouveau'}</span>
            </button>
            <button
              onClick={handleToggleFeatured}
              className={`flex-1 font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm ${
                vehicle.isFeatured
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-orange-100 hover:bg-orange-200 text-orange-700'
              }`}
            >
              <Star className="h-3 w-3" />
              <span>{vehicle.isFeatured ? 'En vedette' : 'Mettre en vedette'}</span>
            </button>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1"
            >
              <Edit className="h-4 w-4" />
              <span>Modifier</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1"
            >
              <Trash2 className="h-4 w-4" />
              <span>Supprimer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};