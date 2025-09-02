import React from 'react';
import { Rental } from '../types/rental';
import { RentalCard } from './RentalCard';
import { Star, Sparkles, Crown } from 'lucide-react';

interface FeaturedRentalsProps {
  rentals: Rental[];
  onRentalClick?: (rental: Rental) => void;
}

export const FeaturedRentals: React.FC<FeaturedRentalsProps> = ({ 
  rentals, 
  onRentalClick 
}) => {
  const featuredRentals = rentals.filter(r => r.isFeatured || r.isNew);

  if (featuredRentals.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl shadow-lg">
            <Crown className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
            Locations Vedettes
          </h2>
        </div>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Découvrez nos locations mises en avant et nos dernières arrivées
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredRentals.map((rental) => (
          <RentalCard
            key={rental.id}
            rental={rental}
            onClick={() => onRentalClick?.(rental)}
          />
        ))}
      </div>
    </div>
  );
};