import React, { useState } from 'react';
import { Parcelle } from '../types/parcelle';
import { X, MapPin, Maximize, Star, Sparkles, Phone, MessageCircle, ChevronLeft, ChevronRight, Zap, Droplets, Loader as Road } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { formatPhoneForCall, formatPhoneForWhatsApp } from '../utils/contacts';

interface ParcelleModalProps {
  parcelle: Parcelle;
  onClose: () => void;
}

export const ParcelleModal: React.FC<ParcelleModalProps> = ({ parcelle, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === parcelle.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? parcelle.photos.length - 1 : prev - 1
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center rounded-t-3xl">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              {parcelle.title}
            </h2>
            <p className="text-2xl font-bold text-orange-500">
              {formatPrice(parcelle.price)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-3 hover:bg-slate-100 rounded-full transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Image Gallery */}
          <div className="relative mb-8">
            <div className="relative h-80 rounded-2xl overflow-hidden">
              <img
                src={parcelle.photos[currentImageIndex] || 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'}
                alt={parcelle.title}
                className="w-full h-full object-cover"
              />
              
              {parcelle.photos.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all duration-200"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all duration-200"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              <div className="absolute top-4 right-4 flex flex-col space-y-2">
                {parcelle.isNew && (
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                    <Sparkles className="h-3 w-3" />
                    <span>NOUVEAU</span>
                  </div>
                )}
                {parcelle.isFeatured && (
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                    <Star className="h-3 w-3" />
                    <span>VEDETTE</span>
                  </div>
                )}
              </div>

              {parcelle.photos.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {parcelle.photos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        index === currentImageIndex
                          ? 'bg-white'
                          : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {parcelle.photos.length > 1 && (
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {parcelle.photos.map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'border-orange-500'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Parcelle Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Caractéristiques</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <Maximize className="h-5 w-5 text-blue-500" />
                  <div>
                    <span className="text-sm text-slate-600">Superficie</span>
                    <p className="font-semibold text-slate-900">{parcelle.area} m²</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <MapPin className="h-5 w-5 text-green-500" />
                  <div>
                    <span className="text-sm text-slate-600">Localisation</span>
                    <p className="font-semibold text-slate-900">{parcelle.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <div className="h-5 w-5 bg-purple-500 rounded-full"></div>
                  <div>
                    <span className="text-sm text-slate-600">Type</span>
                    <p className="font-semibold text-slate-900">{parcelle.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <div className="h-5 w-5 bg-orange-500 rounded-full"></div>
                  <div>
                    <span className="text-sm text-slate-600">Zonage</span>
                    <p className="font-semibold text-slate-900">{parcelle.zoning}</p>
                  </div>
                </div>
              </div>

              {/* Commodités */}
              <div className="mt-6">
                <h4 className="text-lg font-bold text-slate-900 mb-3">Commodités</h4>
                <div className="grid grid-cols-1 gap-2">
                  <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                    parcelle.hasElectricity ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50'
                  }`}>
                    <Zap className="h-4 w-4" />
                    <span className="font-medium">Électricité {parcelle.hasElectricity ? 'disponible' : 'non disponible'}</span>
                  </div>
                  <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                    parcelle.hasWater ? 'text-blue-600 bg-blue-50' : 'text-red-500 bg-red-50'
                  }`}>
                    <Droplets className="h-4 w-4" />
                    <span className="font-medium">Eau courante {parcelle.hasWater ? 'disponible' : 'non disponible'}</span>
                  </div>
                  <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                    parcelle.hasRoad ? 'text-gray-600 bg-gray-50' : 'text-red-500 bg-red-50'
                  }`}>
                    <Road className="h-4 w-4" />
                    <span className="font-medium">Accès routier {parcelle.hasRoad ? 'disponible' : 'non disponible'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {parcelle.description}
              </p>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-200">
                <h4 className="text-lg font-bold text-slate-900 mb-4">Contactez le vendeur</h4>
                <div className="space-y-3">
                  <a
                    href={formatPhoneForCall(parcelle.phone)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Appeler {parcelle.phone}</span>
                  </a>
                  <a
                    href={formatPhoneForWhatsApp(parcelle.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};