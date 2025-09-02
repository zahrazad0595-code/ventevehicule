import React from 'react';
import { Brand } from '../types/brand';
import { Edit, Trash2, Eye, EyeOff, Car } from 'lucide-react';

interface AdminBrandCardProps {
  brand: Brand;
  onEdit: () => void;
  onDelete: () => void;
  onToggleActive: () => void;
}

export const AdminBrandCard: React.FC<AdminBrandCardProps> = ({
  brand,
  onEdit,
  onDelete,
  onToggleActive
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
        <Car className="h-12 w-12 text-slate-400" />
        <div className="absolute top-2 right-2">
          <div className={`px-2 py-1 rounded-lg text-xs font-bold ${
            brand.isActive 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {brand.isActive ? 'ACTIVE' : 'INACTIVE'}
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            {brand.name}
          </h3>
          <p className="text-sm text-slate-500">
            Créé le {new Date(brand.createdAt).toLocaleDateString('fr-FR')}
          </p>
        </div>

        <div className="space-y-2">
          <button
            onClick={onToggleActive}
            className={`w-full font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 ${
              brand.isActive
                ? 'bg-red-100 hover:bg-red-200 text-red-700'
                : 'bg-green-100 hover:bg-green-200 text-green-700'
            }`}
          >
            {brand.isActive ? (
              <>
                <EyeOff className="h-4 w-4" />
                <span>Désactiver</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                <span>Activer</span>
              </>
            )}
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={onEdit}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Edit className="h-4 w-4" />
              <span>Modifier</span>
            </button>
            <button
              onClick={onDelete}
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