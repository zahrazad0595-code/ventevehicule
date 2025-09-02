import React, { useState, useEffect } from 'react';
import { Parcelle } from '../types/parcelle';
import { Location } from '../types/location';
import { ParcelleSearchFilters } from './ParcelleSearchFilters';
import { FeaturedParcelles } from './FeaturedParcelles';
import { ParcelleCard } from './ParcelleCard';
import { ParcelleModal } from './ParcelleModal';
import { Pagination } from './Pagination';
import { Footer } from './Footer';
import { Crown, Sparkles } from 'lucide-react';

interface ParcelleViewProps {
  parcelles: Parcelle[];
  locations: Location[];
}

export const ParcelleView: React.FC<ParcelleViewProps> = ({ parcelles, locations }) => {
  const [filteredParcelles, setFilteredParcelles] = useState<Parcelle[]>(parcelles);
  const [selectedParcelle, setSelectedParcelle] = useState<Parcelle | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    setFilteredParcelles(parcelles);
    setCurrentPage(1);
  }, [parcelles]);

  const handleFilterChange = (filters: any) => {
    let filtered = parcelles;

    if (filters.location) {
      filtered = filtered.filter(parcelle => parcelle.location === filters.location);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(parcelle => parcelle.price >= filters.minPrice);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(parcelle => parcelle.price <= filters.maxPrice);
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter(parcelle => parcelle.type === filters.type);
    }

    if (filters.zoning !== 'all') {
      filtered = filtered.filter(parcelle => parcelle.zoning === filters.zoning);
    }

    setFilteredParcelles(filtered);
    setCurrentPage(1);
  };

  const handleShowFeatured = () => {
    const featuredParcelles = parcelles.filter(p => p.isFeatured || p.isNew);
    setFilteredParcelles(featuredParcelles);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredParcelles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentParcelles = filteredParcelles.slice(startIndex, endIndex);
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Crown className="h-16 w-16 text-white animate-bounce" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-orange-100 to-amber-100 bg-clip-text text-transparent">
                Parcelles à Vendre
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto">
              Découvrez nos terrains d'exception dans les meilleurs emplacements <br></br>
              <b>Vous avez une parcelle à vendre ? Contactez-nous : nous la vendrons au plus vite.</b>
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
        <ParcelleSearchFilters 
          locations={locations} 
          onFilterChange={handleFilterChange}
        />
      </div>

      <FeaturedParcelles 
        parcelles={parcelles} 
        onParcelleClick={setSelectedParcelle}
      />

      {/* All Parcelles Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-orange-900 bg-clip-text text-transparent mb-4">
            Toutes nos Parcelles
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explorez notre collection complète de terrains disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentParcelles.map((parcelle) => (
            <ParcelleCard
              key={parcelle.id}
              parcelle={parcelle}
              onClick={() => setSelectedParcelle(parcelle)}
            />
          ))}
        </div>

        {filteredParcelles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-slate-500">Aucune parcelle trouvée avec ces critères</p>
          </div>
        ) : (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={filteredParcelles.length}
          />
        )}
      </div>

      <Footer />

      {selectedParcelle && (
        <ParcelleModal
          parcelle={selectedParcelle}
          onClose={() => setSelectedParcelle(null)}
        />
      )}
    </div>
  );
};