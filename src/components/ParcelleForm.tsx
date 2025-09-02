import React, { useState, useEffect } from 'react';
import { Parcelle, ParcelleFormData } from '../types/parcelle';
import { Location } from '../types/location';
import { X, Star, Sparkles, Zap, Droplets, Loader as Road } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

interface ParcelleFormProps {
  parcelle?: Parcelle | null;
  locations: Location[];
  onSubmit: (data: ParcelleFormData) => void;
  onCancel: () => void;
}

export const ParcelleForm: React.FC<ParcelleFormProps> = ({
  parcelle,
  locations,
  onSubmit,
  onCancel
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ParcelleFormData>({
    title: '',
    location: '',
    area: 0,
    price: 0,
    type: 'Résidentiel',
    zoning: 'Zone urbaine',
    description: '',
    photos: [],
    isFeatured: false,
    isNew: false,
    hasElectricity: false,
    hasWater: false,
    hasRoad: false,
    phone: ''
  });

  useEffect(() => {
    if (parcelle) {
      setFormData({
        title: parcelle.title,
        location: parcelle.location,
        area: parcelle.area,
        price: parcelle.price,
        type: parcelle.type,
        zoning: parcelle.zoning,
        description: parcelle.description,
        photos: parcelle.photos,
        isFeatured: parcelle.isFeatured,
        isNew: parcelle.isNew,
        hasElectricity: parcelle.hasElectricity,
        hasWater: parcelle.hasWater,
        hasRoad: parcelle.hasRoad,
        phone: parcelle.phone
      });
    }
  }, [parcelle]);

  const handleInputChange = (field: keyof ParcelleFormData, value: any) => {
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
            {parcelle ? 'Modifier la parcelle' : 'Ajouter une parcelle'}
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
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Terrain Résidentiel - Quartier..."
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
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                Superficie (m²) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.area}
                onChange={(e) => handleInputChange('area', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Prix (DJF) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.price}
                onChange={(e) => handleInputChange('price', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="15000000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Type *
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="Résidentiel">Résidentiel</option>
                <option value="Commercial">Commercial</option>
                <option value="Industriel">Industriel</option>
                <option value="Agricole">Agricole</option>
                <option value="Mixte">Mixte</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Zonage *
              </label>
              <select
                required
                value={formData.zoning}
                onChange={(e) => handleInputChange('zoning', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="Zone urbaine">Zone urbaine</option>
                <option value="Zone rurale">Zone rurale</option>
                <option value="Zone commerciale">Zone commerciale</option>
                <option value="Zone industrielle">Zone industrielle</option>
                <option value="Zone résidentielle">Zone résidentielle</option>
              </select>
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
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="+253 77767996"
            />
          </div>

          {/* Commodités */}
          <div className="bg-slate-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Commodités disponibles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasElectricity}
                  onChange={(e) => handleInputChange('hasElectricity', e.target.checked)}
                  className="w-5 h-5 text-green-500 border-2 border-slate-300 rounded focus:ring-green-500"
                />
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-slate-700">Électricité</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasWater}
                  onChange={(e) => handleInputChange('hasWater', e.target.checked)}
                  className="w-5 h-5 text-blue-500 border-2 border-slate-300 rounded focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-slate-700">Eau courante</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasRoad}
                  onChange={(e) => handleInputChange('hasRoad', e.target.checked)}
                  className="w-5 h-5 text-gray-500 border-2 border-slate-300 rounded focus:ring-gray-500"
                />
                <div className="flex items-center space-x-2">
                  <Road className="h-5 w-5 text-gray-500" />
                  <span className="font-medium text-slate-700">Accès routier</span>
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
                  className="w-5 h-5 text-orange-500 border-2 border-slate-300 rounded focus:ring-orange-500"
                />
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-orange-500" />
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
              Les parcelles en vedette et nouvelles apparaîtront dans la section spéciale de la page d'accueil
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
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Décrivez la parcelle, ses avantages, son emplacement..."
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
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>{parcelle ? 'Mise à jour...' : 'Ajout...'}</span>
                </div>
              ) : (
                parcelle ? 'Mettre à jour' : 'Ajouter'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};