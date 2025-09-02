import React, { useState } from 'react';
import { Brand } from '../types/brand';
import { AdminBrandCard } from './AdminBrandCard';
import { BrandForm } from './BrandForm';
import { ConfirmDialog } from './ConfirmDialog';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { Plus, Car, Eye, EyeOff, Building } from 'lucide-react';

interface AdminBrandViewProps {
  brands: Brand[];
  onAddBrand: (brand: any) => void;
  onUpdateBrand: (id: string, brand: any) => void;
  onToggleActive: (id: string) => void;
  onDeleteBrand: (id: string) => void;
}

export const AdminBrandView: React.FC<AdminBrandViewProps> = ({
  brands,
  onAddBrand,
  onUpdateBrand,
  onToggleActive,
  onDeleteBrand
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const { isOpen, options, confirm, handleConfirm, handleCancel } = useConfirmDialog();

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setShowForm(true);
  };

  const handleFormSubmit = (brandData: any) => {
    if (editingBrand) {
      onUpdateBrand(editingBrand.id, brandData);
    } else {
      onAddBrand(brandData);
    }
    setShowForm(false);
    setEditingBrand(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBrand(null);
  };

  const handleDeleteBrand = async (id: string) => {
    const brand = brands.find(b => b.id === id);
    const brandName = brand ? brand.name : 'cette marque';
    
    const confirmed = await confirm({
      title: 'Supprimer la marque',
      message: `Êtes-vous sûr de vouloir supprimer ${brandName} ? Cette action est irréversible.`,
      confirmText: 'Supprimer',
      cancelText: 'Annuler',
      type: 'danger'
    });

    if (confirmed) {
      onDeleteBrand(id);
    }
  };

  const activeCount = brands.filter(b => b.isActive).length;
  const inactiveCount = brands.filter(b => !b.isActive).length;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Gestion des Marques</h3>
          <p className="text-slate-600">Gérez les marques de véhicules disponibles</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter une marque</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Building className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{brands.length}</div>
              <p className="text-sm text-slate-600">Total marques</p>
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
              <Car className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{brands.length}</div>
              <p className="text-sm text-slate-600">Disponibles</p>
            </div>
          </div>
        </div>
      </div>

      {brands.length === 0 ? (
        <div className="text-center py-16">
          <Building className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">
            Aucune marque configurée
          </h3>
          <p className="text-slate-500 mb-6">
            Commencez par ajouter votre première marque de véhicule
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
          >
            Ajouter une marque
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <AdminBrandCard
              key={brand.id}
              brand={brand}
              onEdit={() => handleEdit(brand)}
              onToggleActive={() => onToggleActive(brand.id)}
              onDelete={() => handleDeleteBrand(brand.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <BrandForm
          brand={editingBrand}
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