import React from 'react';
import { Parcelle } from '../types/parcelle';
import { Edit, Trash2, MapPin, Maximize, Star, Sparkles, Zap, Droplets, Loader as Road } from 'lucide-react';
import { formatPrice } from '../utils/currency';

interface AdminParcelleCardProps {
  parcelle: Parcelle;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
  onToggleNew: () => void;
}

export const AdminParcelleCard: React.FC<AdminParcelleCardProps> = ({
  parcelle,
  onEdit,
  onDelete,
  onToggleFeatured,
  onToggleNew
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={parcelle.photos[0] || 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'}
          alt={parcelle.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col space-y-1">
          {parcelle.isNew && (
            <div className="bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>NOUVEAU</span>
            </div>
          )}
          {parcelle.isFeatured && (
            <div className="bg-orange-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center space-x-1">
              <Star className="h-3 w-3" />
              <span>VEDETTE</span>
            </div>
          )}
          <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-lg text-sm">
            {parcelle.photos.length} photo{parcelle.photos.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {parcelle.title}
            </h3>
            <p className="text-xl font-bold text-orange-500">
              {formatPrice(parcelle.price)}
            </p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-lg">
            {parcelle.area} m²
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-4">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{parcelle.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Maximize className="h-4 w-4" />
            <span>{parcelle.type}</span>
          </div>
          <div className="col-span-2 text-xs">
            <span>{parcelle.zoning}</span>
          </div>
        </div>

        {/* Commodités */}
        <div className="flex items-center space-x-3 text-xs mb-4">
          <div className={`flex items-center space-x-1 ${parcelle.hasElectricity ? 'text-green-600' : 'text-red-500'}`}>
            <Zap className="h-3 w-3" />
            <span>Élec.</span>
          </div>
          <div className={`flex items-center space-x-1 ${parcelle.hasWater ? 'text-blue-600' : 'text-red-500'}`}>
            <Droplets className="h-3 w-3" />
            <span>Eau</span>
          </div>
          <div className={`flex items-center space-x-1 ${parcelle.hasRoad ? 'text-gray-600' : 'text-red-500'}`}>
            <Road className="h-3 w-3" />
            <span>Route</span>
          </div>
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
                parcelle.isNew
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-green-100 hover:bg-green-200 text-green-700'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{parcelle.isNew ? 'Nouveau' : 'Marquer nouveau'}</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFeatured();
              }}
              className={`flex-1 font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm ${
                parcelle.isFeatured
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-orange-100 hover:bg-orange-200 text-orange-700'
              }`}
            >
              <Star className="h-3 w-3" />
              <span>{parcelle.isFeatured ? 'En vedette' : 'Mettre en vedette'}</span>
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