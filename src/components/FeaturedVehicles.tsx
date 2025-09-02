import React from 'react';
import { Vehicle } from '../types/vehicle';
import { Brand } from '../types/brand';
import { VehicleCard } from './VehicleCard';

interface FeaturedVehiclesProps {
  vehicles: Vehicle[];
  brands?: Brand[];
  onVehicleClick?: (vehicle: Vehicle) => void;
}

export const FeaturedVehicles: React.FC<FeaturedVehiclesProps> = ({ 
  vehicles, 
  brands = [], 
  onVehicleClick 
}) => {
  const featuredVehicles = vehicles.filter(v => v.isFeatured || v.isNew);

  if (featuredVehicles.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-indigo-900 bg-clip-text text-transparent mb-4">
          Véhicules Vedettes
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Découvrez nos véhicules mis en avant et nos dernières arrivées
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredVehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            brand={brands.find(b => b.id === vehicle.brandId)}
            onClick={() => onVehicleClick?.(vehicle)}
          />
        ))}
      </div>
    </div>
  );
};