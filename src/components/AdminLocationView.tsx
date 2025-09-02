import React, { useState } from 'react';
import { Location } from '../types/location';
import { AdminLocationCard } from './AdminLocationCard';
import { LocationForm } from './LocationForm';
import { ConfirmDialog } from './ConfirmDialog';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { Plus, MapPin, Eye, EyeOff, Building } from 'lucide-react';

interface AdminLocationViewProps {
  locations: Location[];
  onAddLocation: (location: any) => void;
  onUpdateLocation: (id: string, location: any) => void;
  onToggleActive: (id: string) => void;
  onDeleteLocation: (id: string) => void;
}

export const AdminLocationView: React.FC<AdminLocationViewProps> = ({
  locations,
  onAddLocation,
  onUpdateLocation,
  onToggleActive,
  onDeleteLocation
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const { isOpen, options, confirm, handleConfirm, handleCancel } = useConfirmDialog();

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    setShowForm(true);
  };

  const handleFormSubmit = (locationData: any) => {
    if (editingLocation) {
      onUpdateLocation(editingLocation.id, locationData);
    } else {
      onAddLocation(locationData);
    }
    setShowForm(false);
    setEditingLocation(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingLocation(null);
  };

  const handleDeleteLocation = async (id: string) => {
    const location = locations.find(l => l.id === id);
    const locationName = location ? location.name : 'cette localisation';
    
    const confirmed = await confirm({
      title: 'Supprimer la localisation',
      message: `Êtes-vous sûr de vouloir supprimer "${locationName}" ? Cette action est irréversible.`,
      confirmText: 'Supprimer',
      cancelText: 'Annuler',
      type: 'danger'
    });

    if (confirmed) {
      onDeleteLocation(id);
    }
  };

  const activeCount = locations.filter(l => l.isActive).length;
  const inactiveCount = locations.filter(l => !l.isActive).length;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Gestion des Localisations</h3>
          <p className="text-slate-600">Gérez les zones géographiques disponibles</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter une localisation</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Building className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{locations.length}</div>
              <p className="text-sm text-slate-600">Total localisations</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-3 rounded-xl">
              <Eye className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{activeCount}</div>
              <p className="text-sm text-slate-600">Actives</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-3 rounded-xl">
              <EyeOff className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{inactiveCount}</div>
              <p className="text-sm text-slate-600">Inactives</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-3 rounded-xl">
              <MapPin className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{locations.length}</div>
              <p className="text-sm text-slate-600">Disponibles</p>
            </div>
          </div>
        </div>
      </div>

      {locations.length === 0 ? (
        <div className="text-center py-16">
          <MapPin className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">
            Aucune localisation configurée
          </h3>
          <p className="text-slate-500 mb-6">
            Commencez par ajouter votre première localisation
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
          >
            Ajouter une localisation
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {locations.map((location) => (
            <AdminLocationCard
              key={location.id}
              location={location}
              onEdit={() => handleEdit(location)}
              onToggleActive={() => onToggleActive(location.id)}
              onDelete={() => handleDeleteLocation(location.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <LocationForm
          location={editingLocation}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
      
      <ConfirmDialog
        isOpen={isOpen}
        title={options.title}
        message={options.message}
        confirmText={options.confirmText}
        cancelText={options.cancelText}
        type={options.type}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
};