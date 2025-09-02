import React from 'react';
import { Rental } from '../types/rental';
import { Edit, Trash2, MapPin, Home, Bath, Star, Sparkles, Car, TreePine, Wind, Waves, Sofa } from 'lucide-react';
import { formatPrice } from '../utils/currency';

interface AdminRentalCardProps {
  rental: Rental;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
  onToggleNew: () => void;
}

export const AdminRentalCard: React.FC<AdminRentalCardProps> = ({
  rental,
  onEdit,
  onDelete,
  onToggleFeatured,
  onToggleNew
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={rental.photos[0] || 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'}
          alt={rental.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col space-y-1">
          {rental.isNew && (
            <div className="bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>NOUVEAU</span>
            </div>
          )}
          {rental.isFeatured && (
            <div className="bg-purple-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Star className="h-3 w-3" />
              <span>VEDETTE</span>
            </div>
          )}
          <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-lg text-sm">
            {rental.photos.length} photo{rental.photos.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {rental.title}
            </h3>
            <p className="text-xl font-bold text-purple-500">
              {formatPrice(rental.monthlyRent)}/mois
            </p>
            <p className="text-sm text-slate-500">
              Caution : {formatPrice(rental.deposit)}
            </p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-lg">
            {rental.area} m²
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-4">
          <div className="flex items-center space-x-1">
            <Home className="h-4 w-4" />
            <span>{rental.rooms} pièces</span>
          </div>
          <div className="flex items-center space-x-1">
            <Bath className="h-4 w-4" />
            <span>{rental.bathrooms} SDB</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{rental.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs">{rental.type}</span>
          </div>
        </div>

        {/* Équipements */}
        <div className="flex items-center space-x-2 text-xs mb-4 flex-wrap gap-1">
          {rental.isFurnished && (
            <div className="flex items-center space-x-1 text-blue-600">
              <Sofa className="h-3 w-3" />
              <span>Meublé</span>
            </div>
          )}
          {rental.hasParking && (
            <div className="flex items-center space-x-1 text-green-600">
              <Car className="h-3 w-3" />
              <span>Parking</span>
            </div>
          )}
          {rental.hasGarden && (
            <div className="flex items-center space-x-1 text-green-600">
              <TreePine className="h-3 w-3" />
              <span>Jardin</span>
            </div>
          )}
          {rental.hasBalcony && (
            <div className="flex items-center space-x-1 text-blue-600">
              <Waves className="h-3 w-3" />
              <span>Balcon</span>
            </div>
          )}
          {rental.hasAirConditioning && (
            <div className="flex items-center space-x-1 text-cyan-600">
              <Wind className="h-3 w-3" />
              <span>Clim</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleNew();
              }}
              className={`flex-1 font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm ${
                rental.isNew
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-green-100 hover:bg-green-200 text-green-700'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{rental.isNew ? 'Nouveau' : 'Marquer nouveau'}</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFeatured();
              }}
              className={`flex-1 font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm ${
                rental.isFeatured
                  ? 'bg-purple-500 hover:bg-purple-600 text-white'
                  : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
              }`}
            >
              <Star className="h-3 w-3" />
              <span>{rental.isFeatured ? 'En vedette' : 'Mettre en vedette'}</span>
            </button>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onEdit();
              }}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Edit className="h-4 w-4" />
              <span>Modifier</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete();
              }}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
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