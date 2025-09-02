import React, { useState } from 'react';
import { Rental } from '../types/rental';
import { Location } from '../types/location';
import { AdminRentalCard } from './AdminRentalCard';
import { RentalForm } from './RentalForm';
import { ConfirmDialog } from './ConfirmDialog';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { Plus, Home, Star, Sparkles, Building } from 'lucide-react';
import { formatPrice } from '../utils/currency';

interface AdminRentalViewProps {
  rentals: Rental[];
  locations: Location[];
  onAddRental: (rental: any) => void;
  onUpdateRental: (id: string, rental: any) => void;
  onToggleFeatured: (id: string) => void;
  onToggleNew: (id: string) => void;
  onDeleteRental: (id: string) => void;
}

export const AdminRentalView: React.FC<AdminRentalViewProps> = ({
  rentals,
  locations,
  onAddRental,
  onUpdateRental,
  onToggleFeatured,
  onToggleNew,
  onDeleteRental
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingRental, setEditingRental] = useState<Rental | null>(null);
  const { isOpen, options, confirm, handleConfirm, handleCancel } = useConfirmDialog();

  const handleEdit = (rental: Rental) => {
    setEditingRental(rental);
    setShowForm(true);
  };

  const handleFormSubmit = (rentalData: any) => {
    if (editingRental) {
      onUpdateRental(editingRental.id, rentalData);
    } else {
      onAddRental(rentalData);
    }
    setShowForm(false);
    setEditingRental(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingRental(null);
  };

  const handleDeleteRental = async (id: string) => {
    const rental = rentals.find(r => r.id === id);
    const rentalName = rental ? rental.title : 'cette location';
    
    const confirmed = await confirm({
      title: 'Supprimer la location',
      message: `Êtes-vous sûr de vouloir supprimer "${rentalName}" ? Cette action est irréversible.`,
      confirmText: 'Supprimer',
      cancelText: 'Annuler',
      type: 'danger'
    });

    if (confirmed) {
      onDeleteRental(id);
    }
  };

  const featuredCount = rentals.filter(r => r.isFeatured).length;
  const newCount = rentals.filter(r => r.isNew).length;
  const totalRevenue = rentals.reduce((total, rental) => total + rental.monthlyRent, 0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Gestion des Locations</h3>
          <p className="text-slate-600">Gérez votre portefeuille locatif</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter une location</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Home className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{rentals.length}</div>
              <p className="text-sm text-slate-600">Total locations</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Star className="h-6 w-6 text-purple-600" />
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
            <div className="bg-green-100 p-3 rounded-xl">
              <Building className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">
                {formatPrice(totalRevenue)}
              </div>
              <p className="text-sm text-slate-600">Revenus potentiels/mois</p>
            </div>
          </div>
        </div>
      </div>

      {rentals.length === 0 ? (
        <div className="text-center py-16">
          <Home className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">
            Aucune location en stock
          </h3>
          <p className="text-slate-500 mb-6">
            Commencez par ajouter votre première location
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
          >
            Ajouter une location
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {rentals.map((rental) => (
            <AdminRentalCard
              key={rental.id}
              rental={rental}
              onEdit={() => handleEdit(rental)}
              onToggleFeatured={() => onToggleFeatured(rental.id)}
              onToggleNew={() => onToggleNew(rental.id)}
              onDelete={() => handleDeleteRental(rental.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <RentalForm
          rental={editingRental}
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