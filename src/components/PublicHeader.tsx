import React from 'react';
import { Car, Home, Building, Settings } from 'lucide-react';

interface PublicHeaderProps {
  currentView: 'vehicles' | 'parcelles' | 'rentals';
  onViewChange: (view: 'vehicles' | 'parcelles' | 'rentals') => void;
  onAdminAccess: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  currentView,
  onViewChange,
  onAdminAccess
}) => {
  return (
    <header className="bg-white shadow-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl shadow-lg">
              <Car className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                AutoMarket
              </h1>
              <p className="text-sm text-slate-600">Véhicules & Immobilier</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onViewChange('vehicles')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                currentView === 'vehicles'
                  ? 'bg-blue-100 text-blue-700 shadow-md'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Car className="h-5 w-5" />
              <span>Véhicules</span>
            </button>
            
            <button
              onClick={() => onViewChange('parcelles')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                currentView === 'parcelles'
                  ? 'bg-green-100 text-green-700 shadow-md'
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Parcelles à Vendre</span>
            </button>
            
            <button
              onClick={() => onViewChange('rentals')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                currentView === 'rentals'
                  ? 'bg-purple-100 text-purple-700 shadow-md'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <Building className="h-5 w-5" />
              <span>Locations Disponibles</span>
            </button>
          </nav>

          {/* Admin Access */}
          <button
            onClick={onAdminAccess}
            className="flex items-center space-x-2 bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Settings className="h-5 w-5" />
            <span className="hidden sm:inline">Administration</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex space-x-2">
            <button
              onClick={() => onViewChange('vehicles')}
              className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                currentView === 'vehicles'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Car className="h-4 w-4" />
              <span>Véhicules</span>
            </button>
            
            <button
              onClick={() => onViewChange('parcelles')}
              className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                currentView === 'parcelles'
                  ? 'bg-green-100 text-green-700'
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Parcelles</span>
            </button>
            
            <button
              onClick={() => onViewChange('rentals')}
              className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                currentView === 'rentals'
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <Building className="h-4 w-4" />
              <span>Locations</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};