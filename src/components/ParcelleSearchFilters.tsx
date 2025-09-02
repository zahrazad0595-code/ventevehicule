import React, { useState } from 'react';
import { Location } from '../types/location';
import { Sliders, MapPin, Building, Zap } from 'lucide-react';

interface ParcelleSearchFiltersProps {
  locations: Location[];
  onFilterChange: (filters: any) => void;
}

export const ParcelleSearchFilters: React.FC<ParcelleSearchFiltersProps> = ({ locations, onFilterChange }) => {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    type: 'all',
    zoning: 'all'
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange({
      ...newFilters,
      minPrice: newFilters.minPrice ? parseInt(newFilters.minPrice) : null,
      maxPrice: newFilters.maxPrice ? parseInt(newFilters.maxPrice) : null
    });
  };

  return (
    <div className="relative mb-12">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-yellow-500/5"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>
        
        <div className="relative">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-3 rounded-2xl shadow-lg">
              <Sliders className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-orange-900 bg-clip-text text-transparent">
                Filtres de Recherche
              </h3>
              <p className="text-slate-600">Trouvez votre parcelle idéale</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                <span>Localisation</span>
              </label>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              >
                <option value="">Toutes les zones</option>
                {locations.filter(l => l.isActive).map((location) => (
                  <option key={location.id} value={location.name}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                <span>Prix minimum</span>
              </label>
              <input
                type="number"
                placeholder="5 000 000 DJF"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                <span>Prix maximum</span>
              </label>
              <input
                type="number"
                placeholder="50 000 000 DJF"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <Building className="w-3 h-3 text-purple-500" />
                <span>Type</span>
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              >
                <option value="all">Tous types</option>
                <option value="Résidentiel">Résidentiel</option>
                <option value="Commercial">Commercial</option>
                <option value="Industriel">Industriel</option>
                <option value="Agricole">Agricole</option>
                <option value="Mixte">Mixte</option>
              </select>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Zonage</span>
              </label>
              <select
                value={filters.zoning}
                onChange={(e) => handleFilterChange('zoning', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              >
                <option value="all">Tous zonages</option>
                <option value="Zone urbaine">Zone urbaine</option>
                <option value="Zone rurale">Zone rurale</option>
                <option value="Zone commerciale">Zone commerciale</option>
                <option value="Zone industrielle">Zone industrielle</option>
                <option value="Zone résidentielle">Zone résidentielle</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};