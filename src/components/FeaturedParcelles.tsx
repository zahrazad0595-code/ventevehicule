import React from 'react';
import { Parcelle } from '../types/parcelle';
import { ParcelleCard } from './ParcelleCard';
import { Star, Sparkles, Crown } from 'lucide-react';

interface FeaturedParcellesProps {
  parcelles: Parcelle[];
  onParcelleClick?: (parcelle: Parcelle) => void;
}

export const FeaturedParcelles: React.FC<FeaturedParcellesProps> = ({ 
  parcelles, 
  onParcelleClick 
}) => {
  const featuredParcelles = parcelles.filter(p => p.isFeatured || p.isNew);

  if (featuredParcelles.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-2xl shadow-lg">
            <Crown className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-orange-900 bg-clip-text text-transparent">
            Parcelles Vedettes
          </h2>
        </div>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Découvrez nos parcelles mises en avant et nos dernières arrivées
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredParcelles.map((parcelle) => (
          <ParcelleCard
            key={parcelle.id}
            parcelle={parcelle}
            onClick={() => onParcelleClick?.(parcelle)}
          />
        ))}
      </div>
    </div>
  );
};