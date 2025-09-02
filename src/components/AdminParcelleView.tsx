import React, { useState } from 'react';
import { Parcelle } from '../types/parcelle';
import { Location } from '../types/location';
import { AdminParcelleCard } from './AdminParcelleCard';
import { ParcelleForm } from './ParcelleForm';
import { ConfirmDialog } from './ConfirmDialog';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { Plus, MapPin, Star, Sparkles, Building } from 'lucide-react';
import { formatPrice } from '../utils/currency';

interface AdminParcelleViewProps {
  parcelles: Parcelle[];
  locations: Location[];
  onAddParcelle: (parcelle: any) => void;
  onUpdateParcelle: (id: string, parcelle: any) => void;
  onToggleFeatured: (id: string) => void;
  onToggleNew: (id: string) => void;
  onDeleteParcelle: (id: string) => void;
}

export const AdminParcelleView: React.FC<AdminParcelleViewProps> = ({
  parcelles,
  locations,
  onAddParcelle,
  onUpdateParcelle,
  onToggleFeatured,
  onToggleNew,
  onDeleteParcelle
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingParcelle, setEditingParcelle] = useState<Parcelle | null>(null);
  const { isOpen, options, confirm, handleConfirm, handleCancel } = useConfirmDialog();

  const handleEdit = (parcelle: Parcelle) => {
    setEditingParcelle(parcelle);
    setShowForm(true);
  };

  const handleFormSubmit = (parcelleData: any) => {
    if (editingParcelle) {
      onUpdateParcelle(editingParcelle.id, parcelleData);
    } else {
      onAddParcelle(parcelleData);
    }
    setShowForm(false);
    setEditingParcelle(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingParcelle(null);
  };

  const handleDeleteParcelle = async (id: string) => {
    const parcelle = parcelles.find(p => p.id === id);
    const parcelleName = parcelle ? parcelle.title : 'cette parcelle';
    
    const confirmed = await confirm({
      title: 'Supprimer la parcelle',
      message: `Êtes-vous sûr de vouloir supprimer "${parcelleName}" ? Cette action est irréversible.`,
      confirmText: 'Supprimer',
      cancelText: 'Annuler',
      type: 'danger'
    });

    if (confirmed) {
      onDeleteParcelle(id);
    }
  };

  const featuredCount = parcelles.filter(p => p.isFeatured).length;
  const newCount = parcelles.filter(p => p.isNew).length;
  const totalArea = parcelles.reduce((total, parcelle) => total + parcelle.area, 0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Gestion des Parcelles</h3>
          <p className="text-slate-600">Gérez votre portefeuille foncier</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter une parcelle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{parcelles.length}</div>
              <p className="text-sm text-slate-600">Total parcelles</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-3 rounded-xl">
              <Star className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{featuredCount}</div>
              <p className="text-sm text-slate-600">En vedette</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-3 rounded-xl">
              <Sparkles className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{newCount}</div>
              <p className="text-sm text-slate-600">Nouvelles</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Building className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-purple-600">
                {totalArea.toLocaleString()} m²
              </div>
              <p className="text-sm text-slate-600">Surface totale</p>
            </div>
          </div>
        </div>
      </div>

      {parcelles.length === 0 ? (
        <div className="text-center py-16">
          <MapPin className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">
            Aucune parcelle en stock
          </h3>
          <p className="text-slate-500 mb-6">
            Commencez par ajouter votre première parcelle
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
          >
            Ajouter une parcelle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {parcelles.map((parcelle) => (
            <AdminParcelleCard
              key={parcelle.id}
              parcelle={parcelle}
              onEdit={() => handleEdit(parcelle)}
              onToggleFeatured={() => onToggleFeatured(parcelle.id)}
              onToggleNew={() => onToggleNew(parcelle.id)}
              onDelete={() => handleDeleteParcelle(parcelle.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <ParcelleForm
          parcelle={editingParcelle}
          locations={locations}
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