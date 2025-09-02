import React from 'react';
import { LogOut, Car, MapPin, Home, Building, Navigation, ArrowLeft, Users } from 'lucide-react';

interface AdminHeaderProps {
  currentView: 'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations';
  onViewChange: (view: 'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations') => void;
  userRole: 'admin' | 'vehicle-admin' | 'property-admin';
  userName: string;
  onLogout: () => void;
  onBackToPublic: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ 
  currentView, 
  onViewChange,
  userRole,
  userName,
  onLogout,
  onBackToPublic
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-2xl border-b-4 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 lg:py-6">
          <div className="flex items-center space-x-2 lg:space-x-3">
            <img 
              src="/ventevehicule.jpg" 
              alt="Djibouti Auto" 
              className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl shadow-lg"
            />
            <div>
              <h1 className="text-lg lg:text-2xl font-bold">Administration</h1>
              <p className="text-xs lg:text-sm text-orange-300">
                {userName} - {userRole === 'vehicle-admin' ? 'Véhicules' : 'Immobilier'}
              </p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onBackToPublic}
              className="px-4 py-2 rounded-xl font-medium transition-all duration-200 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center space-x-2 border border-slate-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Retour au site</span>
            </button>

            <nav className="flex space-x-1">
              {userRole === 'admin' ? (
                <>
                  <button
                    onClick={() => onViewChange('admin-vehicles')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-vehicles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Car className="h-4 w-4" />
                    <span>Véhicules</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-parcelles')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-parcelles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Parcelles</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-rentals')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-rentals'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Home className="h-4 w-4" />
                    <span>Locations</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-brands')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-brands'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Building className="h-4 w-4" />
                    <span>Marques</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-locations')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-locations'
                        ? 'bg-teal-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Localisations</span>
                  </button>
                </>
              ) : userRole === 'vehicle-admin' ? (
                <>
                  <button
                    onClick={() => onViewChange('admin-vehicles')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-vehicles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Car className="h-4 w-4" />
                    <span>Véhicules</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-brands')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-brands'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Building className="h-4 w-4" />
                    <span>Marques</span>
                  </button>
                </>
              ) : userRole === 'property-admin' ? (
                <>
                  <button
                    onClick={() => onViewChange('admin-parcelles')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-parcelles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Parcelles</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-rentals')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-rentals'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Home className="h-4 w-4" />
                    <span>Locations</span>
                  </button>
                  <button
                    onClick={() => onViewChange('admin-locations')}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-locations'
                        ? 'bg-teal-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    } flex items-center space-x-2`}
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Localisations</span>
                  </button>
                </>
              ) : null}
            </nav>

            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 text-slate-300 hover:text-white hover:bg-red-600 border border-red-500"
            >
              <LogOut className="h-4 w-4" />
              <span>Déconnexion</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-slate-700 mt-4 pt-4">
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => {
                  onBackToPublic();
                  setIsMobileMenuOpen(false);
                }}
                className="px-4 py-3 rounded-xl font-medium transition-all duration-200 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center space-x-2 text-left border border-slate-600"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Retour au site</span>
              </button>

              {userRole === 'admin' ? (
                <>
                  <button
                    onClick={() => {
                      onViewChange('admin-vehicles');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-vehicles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Car className="h-4 w-4" />
                    <span>Véhicules</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-parcelles');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-parcelles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Parcelles</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-rentals');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-rentals'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Home className="h-4 w-4" />
                    <span>Locations</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-brands');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-brands'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Building className="h-4 w-4" />
                    <span>Marques</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-locations');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-locations'
                        ? 'bg-teal-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Localisations</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-users');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-users'
                        ? 'bg-indigo-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Vendeurs</span>
                  </button>
                </>
              ) : userRole === 'vehicle-admin' || userRole === 'vehicle-seller' ? (
                <>
                  <button
                    onClick={() => {
                      onViewChange('admin-vehicles');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-vehicles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Car className="h-4 w-4" />
                    <span>Véhicules</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-brands');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-brands'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Building className="h-4 w-4" />
                    <span>Marques</span>
                  </button>
                </>
              ) : userRole === 'property-admin' ? (
                <>
                  <button
                    onClick={() => {
                      onViewChange('admin-parcelles');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-parcelles'
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Parcelles</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-rentals');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-rentals'
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Home className="h-4 w-4" />
                    <span>Locations</span>
                  </button>
                  <button
                    onClick={() => {
                      onViewChange('admin-locations');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentView === 'admin-locations'
                        ? 'bg-teal-500 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    } flex items-center space-x-2 text-left`}
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Localisations</span>
                  </button>
                </>
              ) : null}
              
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 text-slate-300 hover:text-white hover:bg-red-600 text-left border border-red-500"
              >
                <LogOut className="h-4 w-4" />
                <span>Déconnexion</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};