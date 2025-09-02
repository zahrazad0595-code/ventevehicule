import React, { useState, useEffect } from 'react';
import { Vehicle } from '../types/vehicle';
import { Brand } from '../types/brand';
import { SearchFilters } from './SearchFilters';
import { FeaturedVehicles } from './FeaturedVehicles';
import { VehicleCard } from './VehicleCard';
import { VehicleModal } from './VehicleModal';
import { Pagination } from './Pagination';
import { Footer } from './Footer';
import { Crown, Sparkles } from 'lucide-react';

interface PublicViewProps {
  vehicles: Vehicle[];
  brands: Brand[];
}

export const PublicView: React.FC<PublicViewProps> = ({ vehicles, brands }) => {
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>(vehicles);
  const [filteredFeaturedVehicles, setFilteredFeaturedVehicles] = useState<Vehicle[]>(vehicles.filter(v => v.isFeatured || v.isNew));
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; // 3x3 grid

  useEffect(() => {
    setFilteredVehicles(vehicles);
    setFilteredFeaturedVehicles(vehicles.filter(v => v.isFeatured || v.isNew));
    setCurrentPage(1); // Reset to first page when vehicles change
  }, [vehicles]);

  const handleFilterChange = (filters: any) => {
    let filtered = vehicles;
    let filteredFeatured = vehicles.filter(v => v.isFeatured || v.isNew);

    if (filters.brand) {
      filtered = filtered.filter(vehicle => vehicle.brand === filters.brand);
      filteredFeatured = filteredFeatured.filter(vehicle => vehicle.brand === filters.brand);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(vehicle => vehicle.price >= filters.minPrice);
      filteredFeatured = filteredFeatured.filter(vehicle => vehicle.price >= filters.minPrice);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(vehicle => vehicle.price <= filters.maxPrice);
      filteredFeatured = filteredFeatured.filter(vehicle => vehicle.price <= filters.maxPrice);
    }

    if (filters.fuel !== 'all') {
      filtered = filtered.filter(vehicle => vehicle.fuel === filters.fuel);
      filteredFeatured = filteredFeatured.filter(vehicle => vehicle.fuel === filters.fuel);
    }

    setFilteredVehicles(filtered);
    setFilteredFeaturedVehicles(filteredFeatured);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleShowFeatured = () => {
    setFilteredVehicles(filteredFeaturedVehicles);
    setCurrentPage(1);
  };

  // Calculate pagination
  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentVehicles = filteredVehicles.slice(startIndex, endIndex);
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Crown className="h-16 w-16 text-white animate-bounce" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-orange-100 to-red-100 bg-clip-text text-transparent">
                Véhicules d'Occasion
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto">
              Découvrez notre sélection de véhicules de qualité aux meilleurs prix <br></br>
                     <b>Vous avez un voiture à vendre ? contactez-nous</b> 
            </p>
            <button 
              onClick={handleShowFeatured}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/30 flex items-center space-x-2 mx-auto"
            >
              <Sparkles className="h-5 w-5" />
              <span>Vedettes & Nouveautés</span>
            </button>
          </div>
        </div>
      </div>

      <div className="relative -mt-16 z-10">
        <SearchFilters 
          brands={brands} 
          onFilterChange={handleFilterChange}
        />
      </div>

      <FeaturedVehicles 
        vehicles={filteredFeaturedVehicles}
        brands={brands}
        onVehicleClick={setSelectedVehicle}
      />

      {/* All Vehicles Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-orange-900 bg-clip-text text-transparent mb-4">
            Tous nos Véhicules
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explorez notre collection complète de véhicules disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onClick={() => setSelectedVehicle(vehicle)}
            />
          ))}
        </div>

        {filteredVehicles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-slate-500">Aucun véhicule trouvé avec ces critères</p>
          </div>
        ) : (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={filteredVehicles.length}
          />
        )}
      </div>

      <Footer />

      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      )}
    </div>
  );
};