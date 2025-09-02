import React, { useState, useEffect } from 'react';
import { Rental } from '../types/rental';
import { Location } from '../types/location';
import { RentalSearchFilters } from './RentalSearchFilters';
import { FeaturedRentals } from './FeaturedRentals';
import { RentalCard } from './RentalCard';
import { RentalModal } from './RentalModal';
import { Pagination } from './Pagination';
import { Footer } from './Footer';
import { Crown, Sparkles } from 'lucide-react';

interface RentalViewProps {
  rentals: Rental[];
  locations: Location[];
}

export const RentalView: React.FC<RentalViewProps> = ({ rentals, locations }) => {
  const [filteredRentals, setFilteredRentals] = useState<Rental[]>(rentals);
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    setFilteredRentals(rentals);
    setCurrentPage(1);
  }, [rentals]);

  const handleFilterChange = (filters: any) => {
    let filtered = rentals;

    if (filters.location) {
      filtered = filtered.filter(rental => rental.location === filters.location);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(rental => rental.monthlyRent >= filters.minPrice);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(rental => rental.monthlyRent <= filters.maxPrice);
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter(rental => rental.type === filters.type);
    }

    if (filters.rooms) {
      filtered = filtered.filter(rental => rental.rooms >= filters.rooms);
    }

    setFilteredRentals(filtered);
    setCurrentPage(1);
  };

  const handleShowFeatured = () => {
    const featuredRentals = rentals.filter(r => r.isFeatured || r.isNew);
    setFilteredRentals(featuredRentals);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredRentals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRentals = filteredRentals.slice(startIndex, endIndex);
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Crown className="h-16 w-16 text-white animate-bounce" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent">
                Locations Disponibles
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Trouvez votre logement idéal dans les meilleurs quartiers <br></br>
              Vous avez des difficultés à trouver un logement ou un locataire ? Contactez-nous !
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
        <RentalSearchFilters 
          locations={locations} 
          onFilterChange={handleFilterChange}
        />
      </div>

      <FeaturedRentals 
        rentals={rentals} 
        onRentalClick={setSelectedRental}
      />

      {/* All Rentals Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent mb-4">
            Toutes nos Locations
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explorez notre collection complète de logements disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentRentals.map((rental) => (
            <RentalCard
              key={rental.id}
              rental={rental}
              onClick={() => setSelectedRental(rental)}
            />
          ))}
        </div>

        {filteredRentals.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-slate-500">Aucune location trouvée avec ces critères</p>
          </div>
        ) : (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={filteredRentals.length}
          />
        )}
      </div>

      <Footer />

      {selectedRental && (
        <RentalModal
          rental={selectedRental}
          onClose={() => setSelectedRental(null)}
        />
      )}
    </div>
  );
};