import React, { useState } from 'react';
import { Location } from '../types/location';
import { Sliders, MapPin, Home, Bath, Maximize } from 'lucide-react';

interface RentalSearchFiltersProps {
  locations: Location[];
  onFilterChange: (filters: any) => void;
}

export const RentalSearchFilters: React.FC<RentalSearchFiltersProps> = ({ locations, onFilterChange }) => {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    type: 'all',
    rooms: ''
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange({
      ...newFilters,
      minPrice: newFilters.minPrice ? parseInt(newFilters.minPrice) : null,
      maxPrice: newFilters.maxPrice ? parseInt(newFilters.maxPrice) : null,
      rooms: newFilters.rooms ? parseInt(newFilters.rooms) : null
    });
  };

  return (
    <div className="relative mb-12">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-rose-500/5"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"></div>
        
        <div className="relative">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl shadow-lg">
              <Sliders className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
                Filtres de Recherche
              </h3>
              <p className="text-slate-600">Trouvez votre location idéale</p>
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
                <span>Loyer minimum</span>
              </label>
              <input
                type="number"
                placeholder="100 000 DJF"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                <span>Loyer maximum</span>
              </label>
              <input
                type="number"
                placeholder="500 000 DJF"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <Home className="w-3 h-3 text-purple-500" />
                <span>Type</span>
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              >
                <option value="all">Tous types</option>
                <option value="Appartement">Appartement</option>
                <option value="Maison">Maison</option>
                <option value="Studio">Studio</option>
                <option value="Villa">Villa</option>
                <option value="Duplex">Duplex</option>
              </select>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center space-x-2">
                <Bath className="w-3 h-3 text-pink-500" />
                <span>Pièces min.</span>
              </label>
              <input
                type="number"
                placeholder="1"
                min="1"
                max="10"
                value={filters.rooms}
                onChange={(e) => handleFilterChange('rooms', e.target.value)}
                className="w-full px-4 py-4 text-sm bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};