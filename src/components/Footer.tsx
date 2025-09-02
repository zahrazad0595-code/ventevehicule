import React from 'react';
import { Car, Home, Building, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-xl">
                <Car className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Véhicules & Immobilier</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Votre partenaire de confiance pour l'achat de véhicules d'occasion, 
              la location immobilière et l'acquisition de parcelles à Djibouti.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Nos Services</h4>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center space-x-2 hover:text-orange-400 transition-colors">
                <Car className="h-4 w-4" />
                <span>Véhicules d'occasion</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-orange-400 transition-colors">
                <Home className="h-4 w-4" />
                <span>Locations disponibles</span>
              </li>
              <li className="flex items-center space-x-2 hover:text-orange-400 transition-colors">
                <Building className="h-4 w-4" />
                <span>Parcelles à vendre</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Contact</h4>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-orange-400" />
                <span>+253 77767996</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-orange-400" />
                <span>djiboutiautoimmo@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                <span>Djibouti, République de Djibouti</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Liens Rapides</h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <a href="#vehicles" className="hover:text-orange-400 transition-colors">
                  Véhicules Vedettes
                </a>
              </li>
              <li>
                <a href="#rentals" className="hover:text-orange-400 transition-colors">
                  Nouveaux Logements
                </a>
              </li>
              <li>
                <a href="#parcelles" className="hover:text-orange-400 transition-colors">
                  Parcelles Vedettes
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-400 transition-colors">
                  Service Personnalisé
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 text-center">
          <p className="text-slate-400">
            © 2025 Véhicules & Immobilier Djibouti. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};