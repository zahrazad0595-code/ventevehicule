import React, { useState, useEffect } from 'react';
import { Rental, RentalFormData } from '../types/rental';
import { Location } from '../types/location';
import { X, Star, Sparkles, Car, TreePine, Wind, Waves, Sofa } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

interface RentalFormProps {
  rental?: Rental | null;
  locations: Location[];
  onSubmit: (data: RentalFormData) => void;
  onCancel: () => void;
}

export const RentalForm: React.FC<RentalFormProps> = ({
  rental,
  locations,
  onSubmit,
  onCancel
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<RentalFormData>({
    title: '',
    location: '',
    type: 'Appartement',
    rooms: 1,
    bathrooms: 1,
    area: 0,
    monthlyRent: 0,
    deposit: 0,
    description: '',
    photos: [],
    isFeatured: false,
    isNew: false,
    isFurnished: false,
    hasParking: false,
    hasGarden: false,
    hasBalcony: false,
    hasAirConditioning: false,
    phone: ''
  });

  useEffect(() => {
    if (rental) {
      setFormData({
        title: rental.title,
        location: rental.location,
        type: rental.type,
        rooms: rental.rooms,
        bathrooms: rental.bathrooms,
        area: rental.area,
        monthlyRent: rental.monthlyRent,
        deposit: rental.deposit,
        description: rental.description,
        photos: rental.photos,
        isFeatured: rental.isFeatured,
        isNew: rental.isNew,
        isFurnished: rental.isFurnished,
        hasParking: rental.hasParking,
        hasGarden: rental.hasGarden,
        hasBalcony: rental.hasBalcony,
        hasAirConditioning: rental.hasAirConditioning,
        phone: rental.phone
      });
    }
  }, [rental]);

  const handleInputChange = (field: keyof RentalFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImagesChange = (newImages: string[]) => {
    setFormData(prev => ({ ...prev, photos: newImages }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    onSubmit(formData);
    
    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto w-full">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">
            {rental ? 'Modifier la location' : 'Ajouter une location'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Titre *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Appartement 3 pièces - Quartier..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Localisation *
              </label>
              <select
                required
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Sélectionner une localisation</option>
                {locations.filter(l => l.isActive).map((location) => (
                  <option key={location.id} value={location.name}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Type *
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="Appartement">Appartement</option>
                <option value="Maison">Maison</option>
                <option value="Studio">Studio</option>
                <option value="Villa">Villa</option>
                <option value="Duplex">Duplex</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Nombre de pièces *
              </label>
              <input
                type="number"
                required
                min="1"
                max="10"
                value={formData.rooms}
                onChange={(e) => handleInputChange('rooms', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Salles de bain *
              </label>
              <input
                type="number"
                required
                min="1"
                max="5"
                value={formData.bathrooms}
                onChange={(e) => handleInputChange('bathrooms', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Superficie (m²) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.area}
                onChange={(e) => handleInputChange('area', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="85"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Loyer mensuel (DJF) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.monthlyRent}
                onChange={(e) => handleInputChange('monthlyRent', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="180000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Caution (DJF) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.deposit}
                onChange={(e) => handleInputChange('deposit', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="360000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Numéro de téléphone *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="+253 77767996"
            />
          </div>

          {/* Équipements */}
          <div className="bg-slate-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Équipements disponibles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFurnished}
                  onChange={(e) => handleInputChange('isFurnished', e.target.checked)}
                  className="w-5 h-5 text-blue-500 border-2 border-slate-300 rounded focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  <Sofa className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-slate-700">Meublé</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasParking}
                  onChange={(e) => handleInputChange('hasParking', e.target.checked)}
                  className="w-5 h-5 text-green-500 border-2 border-slate-300 rounded focus:ring-green-500"
                />
                <div className="flex items-center space-x-2">
                  <Car className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-slate-700">Parking</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasGarden}
                  onChange={(e) => handleInputChange('hasGarden', e.target.checked)}
                  className="w-5 h-5 text-green-500 border-2 border-slate-300 rounded focus:ring-green-500"
                />
                <div className="flex items-center space-x-2">
                  <TreePine className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-slate-700">Jardin</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasBalcony}
                  onChange={(e) => handleInputChange('hasBalcony', e.target.checked)}
                  className="w-5 h-5 text-blue-500 border-2 border-slate-300 rounded focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  <Waves className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-slate-700">Balcon</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasAirConditioning}
                  onChange={(e) => handleInputChange('hasAirConditioning', e.target.checked)}
                  className="w-5 h-5 text-cyan-500 border-2 border-slate-300 rounded focus:ring-cyan-500"
                />
                <div className="flex items-center space-x-2">
                  <Wind className="h-5 w-5 text-cyan-500" />
                  <span className="font-medium text-slate-700">Climatisation</span>
                </div>
              </label>
            </div>
          </div>

          {/* Options de mise en avant */}
          <div className="bg-slate-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Options de mise en avant</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => handleInputChange('isFeatured', e.target.checked)}
                  className="w-5 h-5 text-purple-500 border-2 border-slate-300 rounded focus:ring-purple-500"
                />
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-purple-500" />
                  <span className="font-medium text-slate-700">Mettre en vedette</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isNew}
                  onChange={(e) => handleInputChange('isNew', e.target.checked)}
                  className="w-5 h-5 text-green-500 border-2 border-slate-300 rounded focus:ring-green-500"
                />
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-slate-700">Marquer comme nouveau</span>
                </div>
              </label>
            </div>
            <p className="text-sm text-slate-500 mt-3">
              Les locations en vedette et nouvelles apparaîtront dans la section spéciale de la page d'accueil
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Décrivez le logement, ses équipements, son emplacement..."
            />
          </div>

          <ImageUpload
            images={formData.photos}
            onImagesChange={handleImagesChange}
            maxImages={4}
          />

          <div className="flex space-x-4 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-3 px-6 rounded-xl transition-colors duration-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>{rental ? 'Mise à jour...' : 'Ajout...'}</span>
                </div>
              ) : (
                rental ? 'Mettre à jour' : 'Ajouter'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};