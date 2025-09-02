import React, { useState } from 'react';
import { Vehicle } from '../types/vehicle';
import { Parcelle } from '../types/parcelle';
import { Rental } from '../types/rental';
import { Brand } from '../types/brand';
import { Location } from '../types/location';
import { AdminHeader } from './AdminHeader';
import { AdminVehicleCard } from './AdminVehicleCard';
import { AdminParcelleView } from './AdminParcelleView';
import { AdminRentalView } from './AdminRentalView';
import { AdminBrandView } from './AdminBrandView';
import { AdminLocationView } from './AdminLocationView';
import { VehicleForm } from './VehicleForm';
import { Plus, Car, Star, Sparkles, Calendar } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { Footer } from './Footer';
import { ConfirmDialog } from './ConfirmDialog';
import { useConfirmDialog } from '../hooks/useConfirmDialog';

interface AdminViewProps {
  currentView: 'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations';
  onViewChange: (view: 'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations') => void;
  vehicles: Vehicle[];
  parcelles: Parcelle[];
  rentals: Rental[];
  brands: Brand[];
  locations: Location[];
  userRole: 'admin' | 'vehicle-admin' | 'property-admin';
  onAddVehicle: (vehicle: any) => void;
  onUpdateVehicle: (id: string, vehicle: any) => void;
  onToggleFeatured: (id: string) => void;
  onToggleNew: (id: string) => void;
  onDeleteVehicle: (id: string) => void;
  onAddParcelle: (parcelle: any) => void;
  onUpdateParcelle: (id: string, parcelle: any) => void;
  onToggleParcelleFeature: (id: string) => void;
  onToggleParcelleNew: (id: string) => void;
  onDeleteParcelle: (id: string) => void;
  onAddRental: (rental: any) => void;
  onUpdateRental: (id: string, rental: any) => void;
  onToggleRentalFeature: (id: string) => void;
  onToggleRentalNew: (id: string) => void;
  onDeleteRental: (id: string) => void;
  onAddBrand: (brand: any) => void;
  onUpdateBrand: (id: string, brand: any) => void;
  onToggleBrandActive: (id: string) => void;
  onDeleteBrand: (id: string) => void;
  onAddLocation: (location: any) => void;
  onUpdateLocation: (id: string, location: any) => void;
  onToggleLocationActive: (id: string) => void;
  onDeleteLocation: (id: string) => void;
  onLogout: () => void;
  userName: string;
  onBackToPublic: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  currentView,
  onViewChange,
  vehicles,
  parcelles,
  rentals,
  brands,
  locations,
  userRole,
  onAddVehicle,
  onUpdateVehicle,
  onToggleFeatured,
  onToggleNew,
  onDeleteVehicle,
  onAddParcelle,
  onUpdateParcelle,
  onToggleParcelleFeature,
  onToggleParcelleNew,
  onDeleteParcelle,
  onAddRental,
  onUpdateRental,
  onToggleRentalFeature,
  onToggleRentalNew,
  onDeleteRental,
  onAddBrand,
  onUpdateBrand,
  onToggleBrandActive,
  onDeleteBrand,
  onAddLocation,
  onUpdateLocation,
  onToggleLocationActive,
  onDeleteLocation,
  onLogout,
  userName,
 onBackToPublic
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const { isOpen, options, confirm, handleConfirm, handleCancel } = useConfirmDialog();

  const handleEdit = (vehicle: Vehicle) => {
    console.log('Editing vehicle:', vehicle);
    setEditingVehicle(vehicle);
    setShowForm(true);
  };

  const handleFormSubmit = async (vehicleData: any) => {
    console.log('Form submit:', { editingVehicle, vehicleData });
    try {
      if (editingVehicle) {
        console.log('Updating vehicle:', editingVehicle.id);
        await onUpdateVehicle(editingVehicle.id, vehicleData);
      } else {
        console.log('Adding new vehicle');
        await onAddVehicle(vehicleData);
      }
      setShowForm(false);
      setEditingVehicle(null);
    } catch (error) {
      console.error('❌ Erreur lors de la soumission:', error);
      // Optionnel: afficher une notification d'erreur à l'utilisateur
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingVehicle(null);
  };

  const handleDeleteVehicle = async (id: string) => {
    const vehicle = vehicles.find(v => v.id === id);
    const vehicleName = vehicle ? `${vehicle.brand} ${vehicle.model}` : 'ce véhicule';
    
    const confirmed = await confirm({
      title: 'Supprimer le véhicule',
      message: `Êtes-vous sûr de vouloir supprimer ${vehicleName} ? Cette action est irréversible.`,
      confirmText: 'Supprimer',
      cancelText: 'Annuler',
      type: 'danger'
    });

    if (confirmed) {
      onDeleteVehicle(id);
    }
  };

  const featuredCount = vehicles.filter(v => v.isFeatured).length;
  const newCount = vehicles.filter(v => v.isNew).length;

  return (
    <>
      <AdminHeader
        currentView={currentView}
        onViewChange={onViewChange}
        userRole={userRole}
        userName={userName}
        onLogout={onLogout}
        onBackToPublic={onBackToPublic}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {currentView === 'admin-vehicles' ? (
          <>
            <div className="mb-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">
                    Gestion des Véhicules
                  </h2>
                  <p className="text-slate-600">
                    Gérez votre inventaire de véhicules
                  </p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Plus className="h-5 w-5" />
                  <span className="hidden sm:inline">Ajouter un véhicule</span>
                  <span className="sm:hidden">Ajouter</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Car className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{vehicles.length}</div>
                    <p className="text-sm text-slate-600">Total véhicules</p>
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
                    <p className="text-sm text-slate-600">Nouveaux</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-3 rounded-xl">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-purple-600">
                      {formatPrice(vehicles.reduce((total, vehicle) => total + vehicle.price, 0))}
                    </div>
                    <p className="text-sm text-slate-600">Valeur stock</p>
                  </div>
                </div>
              </div>
            </div>

            {vehicles.length === 0 ? (
              <div className="text-center py-16">
                <Car className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-600 mb-2">
                  Aucun véhicule en stock
                </h3>
                <p className="text-slate-500 mb-6">
                  Commencez par ajouter votre premier véhicule
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                >
                  Ajouter un véhicule
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {vehicles.map((vehicle) => (
                  <AdminVehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onEdit={() => handleEdit(vehicle)}
                    onToggleFeatured={() => onToggleFeatured(vehicle.id)}
                    onToggleNew={() => onToggleNew(vehicle.id)}
                    onDelete={() => handleDeleteVehicle(vehicle.id)}
                  />
                ))}
              </div>
            )}
          </>
        ) : currentView === 'admin-parcelles' ? (
          <AdminParcelleView
            parcelles={parcelles}
            locations={locations}
            onAddParcelle={onAddParcelle}
            onUpdateParcelle={onUpdateParcelle}
            onToggleFeatured={onToggleParcelleFeature}
            onToggleNew={onToggleParcelleNew}
            onDeleteParcelle={onDeleteParcelle}
          />
        ) : currentView === 'admin-rentals' ? (
          <AdminRentalView
            rentals={rentals}
            locations={locations}
            onAddRental={onAddRental}
            onUpdateRental={onUpdateRental}
            onToggleFeatured={onToggleRentalFeature}
            onToggleNew={onToggleRentalNew}
            onDeleteRental={onDeleteRental}
          />
        ) : currentView === 'admin-brands' ? (
          <AdminBrandView
            brands={brands}
            onAddBrand={onAddBrand}
            onUpdateBrand={onUpdateBrand}
            onToggleActive={onToggleBrandActive}
            onDeleteBrand={onDeleteBrand}
          />
        ) : currentView === 'admin-locations' ? (
          <AdminLocationView
            locations={locations}
            onAddLocation={onAddLocation}
            onUpdateLocation={onUpdateLocation}
            onToggleActive={onToggleLocationActive}
            onDeleteLocation={onDeleteLocation}
          />
        ) : null}

        {showForm && (
          <VehicleForm
            vehicle={editingVehicle}
            brands={brands}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}
      </div>
      </div>
      
      <Footer />
      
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
    </>
  );
};