import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Location, LocationFormData } from '../types/location';

export const useSupabaseLocations = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      const formattedLocations: Location[] = data.map(location => ({
        id: location.id,
        name: location.name,
        isActive: location.is_active,
        createdAt: location.created_at,
        updatedAt: location.updated_at
      }));

      setLocations(formattedLocations);
    } catch (error) {
      console.error('Error fetching locations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const addLocation = async (
    locationData: LocationFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .insert({
          name: locationData.name,
          is_active: locationData.isActive
        })
        .select()
        .single();

      if (error) throw error;

      await fetchLocations();
      showSuccess?.('Localisation ajoutée', `${locationData.name} ajoutée avec succès !`);
      return data;
    } catch (error) {
      console.error('Error adding location:', error);
      showError?.('Erreur', `Erreur lors de l'ajout: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const updateLocation = async (
    id: string, 
    locationData: LocationFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const { error } = await supabase
        .from('locations')
        .update({
          name: locationData.name,
          is_active: locationData.isActive
        })
        .eq('id', id);

      if (error) throw error;

      await fetchLocations();
      showSuccess?.('Localisation modifiée', `${locationData.name} modifiée avec succès !`);
    } catch (error) {
      console.error('Error updating location:', error);
      showError?.('Erreur', `Erreur lors de la modification: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const toggleActive = async (id: string) => {
    try {
      const location = locations.find(l => l.id === id);
      if (!location) return;

      const { error } = await supabase
        .from('locations')
        .update({ is_active: !location.isActive })
        .eq('id', id);

      if (error) throw error;

      await fetchLocations();
    } catch (error) {
      console.error('Error toggling active:', error);
      throw error;
    }
  };

  const deleteLocation = async (
    id: string,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const locationToDelete = locations.find(l => l.id === id);
      
      const { error } = await supabase
        .from('locations')
        .delete()
        .eq('id', id);

      if (error) throw error;

      await fetchLocations();
      
      if (locationToDelete) {
        showSuccess?.('Localisation supprimée', `${locationToDelete.name} supprimée avec succès !`);
      } else {
        showSuccess?.('Localisation supprimée', 'Localisation supprimée avec succès !');
      }
    } catch (error) {
      console.error('Error deleting location:', error);
      showError?.('Erreur', `Erreur lors de la suppression: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const getLocationById = (id: string) => {
    return locations.find(location => location.id === id);
  };

  const getActiveLocations = () => {
    return locations.filter(location => location.isActive);
  };

  return {
    locations,
    loading,
    addLocation,
    updateLocation,
    toggleActive,
    deleteLocation,
    getLocationById,
    getActiveLocations,
    refetch: fetchLocations
  };
};