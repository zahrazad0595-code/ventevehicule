import React, { useState } from 'react';
import { Rental } from '../types/rental';
import { X, MapPin, Home, Bath, Star, Sparkles, Phone, MessageCircle, ChevronLeft, ChevronRight, Car, TreePine, Wind, Waves, Sofa } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { formatPhoneForCall, formatPhoneForWhatsApp } from '../utils/contacts';

interface RentalModalProps {
  rental: Rental;
  onClose: () => void;
}

export const RentalModal: React.FC<RentalModalProps> = ({ rental, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === rental.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? rental.photos.length - 1 : prev - 1
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center rounded-t-3xl">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              {rental.title}
            </h2>
            <p className="text-2xl font-bold text-purple-500">
              {formatPrice(rental.monthlyRent)}/mois
            </p>
            <p className="text-sm text-slate-500">
              Caution : {formatPrice(rental.deposit)}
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
                src={rental.photos[currentImageIndex] || 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'}
                alt={rental.title}
                className="w-full h-full object-cover"
              />
              
              {rental.photos.length > 1 && (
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
                {rental.isNew && (
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                    <Sparkles className="h-3 w-3" />
                    <span>NOUVEAU</span>
                  </div>
                )}
                {rental.isFeatured && (
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                    <Star className="h-3 w-3" />
                    <span>VEDETTE</span>
                  </div>
                )}
              </div>

              {rental.photos.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {rental.photos.map((_, index) => (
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

            {rental.photos.length > 1 && (
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {rental.photos.map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'border-purple-500'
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

          {/* Rental Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Caractéristiques</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <Home className="h-5 w-5 text-purple-500" />
                  <div>
                    <span className="text-sm text-slate-600">Type</span>
                    <p className="font-semibold text-slate-900">{rental.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <Home className="h-5 w-5 text-blue-500" />
                  <div>
                    <span className="text-sm text-slate-600">Pièces</span>
                    <p className="font-semibold text-slate-900">{rental.rooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <Bath className="h-5 w-5 text-cyan-500" />
                  <div>
                    <span className="text-sm text-slate-600">Salles de bain</span>
                    <p className="font-semibold text-slate-900">{rental.bathrooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                  <MapPin className="h-5 w-5 text-green-500" />
                  <div>
                    <span className="text-sm text-slate-600">Localisation</span>
                    <p className="font-semibold text-slate-900">{rental.location}</p>
                  </div>
                </div>
              </div>

              {/* Équipements */}
              <div className="mt-6">
                <h4 className="text-lg font-bold text-slate-900 mb-3">Équipements</h4>
                <div className="grid grid-cols-2 gap-2">
                  {rental.isFurnished && (
                    <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                      <Sofa className="h-4 w-4" />
                      <span className="text-sm font-medium">Meublé</span>
                    </div>
                  )}
                  {rental.hasParking && (
                    <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                      <Car className="h-4 w-4" />
                      <span className="text-sm font-medium">Parking</span>
                    </div>
                  )}
                  {rental.hasGarden && (
                    <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                      <TreePine className="h-4 w-4" />
                      <span className="text-sm font-medium">Jardin</span>
                    </div>
                  )}
                  {rental.hasBalcony && (
                    <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                      <Waves className="h-4 w-4" />
                      <span className="text-sm font-medium">Balcon</span>
                    </div>
                  )}
                  {rental.hasAirConditioning && (
                    <div className="flex items-center space-x-2 text-cyan-600 bg-cyan-50 px-3 py-2 rounded-lg">
                      <Wind className="h-4 w-4" />
                      <span className="text-sm font-medium">Climatisation</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {rental.description}
              </p>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200">
                <h4 className="text-lg font-bold text-slate-900 mb-4">Contactez le propriétaire</h4>
                <div className="space-y-3">
                  <a
                    href={formatPhoneForCall(rental.phone)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Appeler {rental.phone}</span>
                  </a>
                  <a
                    href={formatPhoneForWhatsApp(rental.phone)}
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