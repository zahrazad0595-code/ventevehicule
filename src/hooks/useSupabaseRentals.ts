import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Rental, RentalFormData } from '../types/rental';

export const useSupabaseRentals = () => {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRentals = async () => {
    try {
      console.log('🔄 Récupération des locations depuis Supabase...');
      
      const { data, error } = await supabase
        .from('rentals')
        .select(`
          *,
          locations (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Erreur fetchRentals:', error);
        return;
      }

      const formattedRentals: Rental[] = (data || []).map(rental => ({
        id: rental.id,
        title: rental.title,
        location: rental.locations?.name || 'Localisation inconnue',
        type: rental.type || 'Appartement',
        rooms: rental.rooms || 1,
        bathrooms: rental.bathrooms || 1,
        area: rental.area,
        monthlyRent: rental.monthly_rent,
        deposit: rental.deposit,
        description: rental.description,
        photos: Array.isArray(rental.photos) ? rental.photos as string[] : [],
        isFeatured: rental.is_featured || false,
        isNew: rental.is_new || false,
        isFurnished: rental.is_furnished || false,
        hasParking: rental.has_parking || false,
        hasGarden: rental.has_garden || false,
        hasBalcony: rental.has_balcony || false,
        hasAirConditioning: rental.has_air_conditioning || false,
        phone: rental.phone || '',
        createdAt: rental.created_at,
        updatedAt: rental.updated_at
      }));

      setRentals(formattedRentals);
      console.log('✅ Locations chargées:', formattedRentals.length);
    } catch (error) {
      console.error('❌ Erreur générale fetchRentals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const addRental = async (
    rentalData: RentalFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('📝 Ajout location:', rentalData);
      
      // Trouver l'ID de la localisation
      let locationId = null;
      if (rentalData.location) {
        const { data: locationData, error: locationError } = await supabase
          .from('locations')
          .select('id')
          .eq('name', rentalData.location)
          .maybeSingle();

        if (locationData && !locationError) {
          locationId = locationData.id;
          console.log('✅ Localisation trouvée:', locationData);
        } else {
          console.warn('⚠️ Localisation non trouvée:', rentalData.location);
        }
      }

      const insertData = {
        title: rentalData.title,
        location_id: locationId,
        type: rentalData.type || 'Appartement',
        rooms: rentalData.rooms || 1,
        bathrooms: rentalData.bathrooms || 1,
        area: rentalData.area,
        monthly_rent: rentalData.monthlyRent,
        deposit: rentalData.deposit,
        description: rentalData.description,
        photos: rentalData.photos || [],
        is_featured: rentalData.isFeatured || false,
        is_new: rentalData.isNew || false,
        is_furnished: rentalData.isFurnished || false,
        has_parking: rentalData.hasParking || false,
        has_garden: rentalData.hasGarden || false,
        has_balcony: rentalData.hasBalcony || false,
        has_air_conditioning: rentalData.hasAirConditioning || false,
        phone: rentalData.phone || ''
      };

      console.log('📝 Données à insérer:', insertData);

      const { data, error } = await supabase
        .from('rentals')
        .insert(insertData)
        .select(`
          *,
          locations (
            id,
            name
          )
        `)
        .single();

      if (error) {
        console.error('❌ Erreur insertion location:', error);
        throw new Error(`Erreur lors de l'ajout: ${error.message}. Détails: ${JSON.stringify(error)}`);
      }
      
      console.log('✅ Location ajoutée:', data);
      await fetchRentals();
      showSuccess?.('Location ajoutée', `${rentalData.title} ajoutée avec succès !`);
      return data;
    } catch (error) {
      console.error('❌ Erreur addRental:', error);
      showError?.('Erreur', `Erreur lors de l'ajout: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const updateRental = async (
    id: string, 
    rentalData: RentalFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('🔄 Modification location:', id, rentalData);
      
      // Trouver l'ID de la localisation
      let locationId = null;
      if (rentalData.location) {
        const { data: locationData, error: locationError } = await supabase
          .from('locations')
          .select('id')
          .eq('name', rentalData.location)
          .maybeSingle();

        if (locationData && !locationError) {
          locationId = locationData.id;
        }
      }

      const updateData = {
        title: rentalData.title,
        location_id: locationId,
        type: rentalData.type,
        rooms: rentalData.rooms,
        bathrooms: rentalData.bathrooms,
        area: rentalData.area,
        monthly_rent: rentalData.monthlyRent,
        deposit: rentalData.deposit,
        description: rentalData.description,
        photos: rentalData.photos,
        is_featured: rentalData.isFeatured,
        is_new: rentalData.isNew,
        is_furnished: rentalData.isFurnished,
        has_parking: rentalData.hasParking,
        has_garden: rentalData.hasGarden,
        has_balcony: rentalData.hasBalcony,
        has_air_conditioning: rentalData.hasAirConditioning,
        phone: rentalData.phone
      };

      const { error } = await supabase
        .from('rentals')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur modification location:', error);
        throw error;
      }
      
      console.log('✅ Location modifiée');
      await fetchRentals();
      showSuccess?.('Location modifiée', `${rentalData.title} modifiée avec succès !`);
    } catch (error) {
      console.error('❌ Erreur updateRental:', error);
      showError?.('Erreur', `Erreur lors de la modification: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const toggleFeatured = async (id: string) => {
    try {
      const rental = rentals.find(r => r.id === id);
      if (!rental) return;

      const { error } = await supabase
        .from('rentals')
        .update({ is_featured: !rental.isFeatured })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleFeatured:', error);
        return;
      }
      
      await fetchRentals();
    } catch (error) {
      console.error('❌ Erreur toggleFeatured:', error);
    }
  };

  const toggleNew = async (id: string) => {
    try {
      const rental = rentals.find(r => r.id === id);
      if (!rental) return;

      const { error } = await supabase
        .from('rentals')
        .update({ is_new: !rental.isNew })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleNew:', error);
        return;
      }
      
      await fetchRentals();
    } catch (error) {
      console.error('❌ Erreur toggleNew:', error);
    }
  };

  const deleteRental = async (
    id: string,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const rentalToDelete = rentals.find(r => r.id === id);
      
      const { error } = await supabase
        .from('rentals')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur suppression location:', error);
        showError?.('Erreur', `Erreur lors de la suppression: ${error.message}`);
        throw error;
      }
      
      console.log('✅ Location supprimée');
      await fetchRentals();
      
      if (rentalToDelete) {
        showSuccess?.('Location supprimée', `${rentalToDelete.title} supprimée avec succès !`);
      } else {
        showSuccess?.('Location supprimée', 'Location supprimée avec succès !');
      }
    } catch (error) {
      console.error('❌ Erreur deleteRental:', error);
      throw error;
    }
  };

  const getRentalById = (id: string) => {
    return rentals.find(rental => rental.id === id);
  };

  return {
    rentals,
    loading,
    addRental,
    updateRental,
    toggleFeatured,
    toggleNew,
    deleteRental,
    getRentalById,
    refetch: fetchRentals
  };
};