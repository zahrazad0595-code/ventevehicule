import React from 'react';
import { Parcelle } from '../types/parcelle';
import { MapPin, Maximize, Star, Sparkles, Phone, MessageCircle, Zap, Droplets, Loader as Road } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { formatPhoneForCall, formatPhoneForWhatsApp } from '../utils/contacts';

interface ParcelleCardProps {
  parcelle: Parcelle;
  onClick: () => void;
}

export const ParcelleCard: React.FC<ParcelleCardProps> = ({ parcelle, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 hover:scale-105"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={parcelle.photos[0] || 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'}
          alt={parcelle.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          {parcelle.isNew && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg animate-pulse">
              <Sparkles className="h-3 w-3" />
              <span>NOUVEAU</span>
            </div>
          )}
          {parcelle.isFeatured && (
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg">
              <Star className="h-3 w-3" />
              <span>VEDETTE</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-2">
            <a
              href={formatPhoneForCall(parcelle.phone)}
              onClick={(e) => e.stopPropagation()}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors duration-200 shadow-lg"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={formatPhoneForWhatsApp(parcelle.phone)}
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
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
              {parcelle.title}
            </h3>
            <p className="text-2xl font-bold text-orange-500">
              {formatPrice(parcelle.price)}
            </p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-semibold">
            {parcelle.area} m²
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-blue-500" />
            <span>{parcelle.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Maximize className="h-4 w-4 text-green-500" />
            <span>{parcelle.type}</span>
          </div>
          <div className="col-span-2 text-xs text-slate-500">
            <span>{parcelle.zoning}</span>
          </div>
        </div>

        {/* Commodités */}
        <div className="flex items-center space-x-4 text-xs mb-4">
          <div className={`flex items-center space-x-1 ${parcelle.hasElectricity ? 'text-green-600' : 'text-red-500'}`}>
            <Zap className="h-3 w-3" />
            <span>Élec.</span>
          </div>
          <div className={`flex items-center space-x-1 ${parcelle.hasWater ? 'text-blue-600' : 'text-red-500'}`}>
            <Droplets className="h-3 w-3" />
            <span>Eau</span>
          </div>
          <div className={`flex items-center space-x-1 ${parcelle.hasRoad ? 'text-gray-600' : 'text-red-500'}`}>
            <Road className="h-3 w-3" />
            <span>Route</span>
          </div>
        </div>

        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {parcelle.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {parcelle.photos.length} photo{parcelle.photos.length > 1 ? 's' : ''}
          </span>
          <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105 shadow-lg">
            Voir détails
          </button>
        </div>
      </div>
    </div>
  );
};