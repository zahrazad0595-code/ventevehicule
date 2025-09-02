import React from 'react';
import { Rental } from '../types/rental';
import { MapPin, Home, Bath, Star, Sparkles, Phone, MessageCircle, Car, TreePine, Wind, Waves, Sofa } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { formatPhoneForCall, formatPhoneForWhatsApp } from '../utils/contacts';

interface RentalCardProps {
  rental: Rental;
  onClick: () => void;
}

export const RentalCard: React.FC<RentalCardProps> = ({ rental, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 hover:scale-105"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={rental.photos[0] || 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'}
          alt={rental.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          {rental.isNew && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg animate-pulse">
              <Sparkles className="h-3 w-3" />
              <span>NOUVEAU</span>
            </div>
          )}
          {rental.isFeatured && (
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg">
              <Star className="h-3 w-3" />
              <span>VEDETTE</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-2">
            <a
              href={formatPhoneForCall(rental.phone)}
              onClick={(e) => e.stopPropagation()}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors duration-200 shadow-lg"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={formatPhoneForWhatsApp(rental.phone)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-colors duration-200 shadow-lg"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors duration-300">
              {rental.title}
            </h3>
            <p className="text-2xl font-bold text-purple-500">
              {formatPrice(rental.monthlyRent)}/mois
            </p>
            <p className="text-sm text-slate-500">
              Caution : {formatPrice(rental.deposit)}
            </p>
          </div>
          <span className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full font-semibold">
            {rental.area} m²
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 mb-4">
          <div className="flex items-center space-x-2">
            <Home className="h-4 w-4 text-purple-500" />
            <span>{rental.rooms} pièces</span>
          </div>
          <div className="flex items-center space-x-2">
            <Bath className="h-4 w-4 text-blue-500" />
            <span>{rental.bathrooms} SDB</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-green-500" />
            <span>{rental.location}</span>
          </div>
          <div className="text-xs text-slate-500">
            <span>{rental.type}</span>
          </div>
        </div>

        {/* Équipements */}
        <div className="flex items-center space-x-3 text-xs mb-4 flex-wrap gap-1">
          {rental.isFurnished && (
            <div className="flex items-center space-x-1 text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              <Sofa className="h-3 w-3" />
              <span>Meublé</span>
            </div>
          )}
          {rental.hasParking && (
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <Car className="h-3 w-3" />
              <span>Parking</span>
            </div>
          )}
          {rental.hasGarden && (
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <TreePine className="h-3 w-3" />
              <span>Jardin</span>
            </div>
          )}
          {rental.hasBalcony && (
            <div className="flex items-center space-x-1 text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              <Waves className="h-3 w-3" />
              <span>Balcon</span>
            </div>
          )}
          {rental.hasAirConditioning && (
            <div className="flex items-center space-x-1 text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">
              <Wind className="h-3 w-3" />
              <span>Clim</span>
            </div>
          )}
        </div>

        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {rental.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {rental.photos.length} photo{rental.photos.length > 1 ? 's' : ''}
          </span>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105 shadow-lg">
            Voir détails
          </button>
        </div>
      </div>
    </div>
  );
};