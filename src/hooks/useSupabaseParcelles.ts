import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Parcelle, ParcelleFormData } from '../types/parcelle';

export const useSupabaseParcelles = () => {
  const [parcelles, setParcelles] = useState<Parcelle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchParcelles = async () => {
    try {
      console.log('🔄 Récupération des parcelles depuis Supabase...');
      
      const { data, error } = await supabase
        .from('parcelles')
        .select(`
          *,
          locations (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Erreur fetchParcelles:', error);
        return;
      }

      const formattedParcelles: Parcelle[] = (data || []).map(parcelle => ({
        id: parcelle.id,
        title: parcelle.title,
        location: parcelle.locations?.name || 'Localisation inconnue',
        area: parcelle.area,
        price: parcelle.price,
        type: parcelle.type || 'Résidentiel',
        zoning: parcelle.zoning || 'Zone urbaine',
        description: parcelle.description,
        photos: Array.isArray(parcelle.photos) ? parcelle.photos as string[] : [],
        isFeatured: parcelle.is_featured || false,
        isNew: parcelle.is_new || false,
        hasElectricity: parcelle.has_electricity || false,
        hasWater: parcelle.has_water || false,
        hasRoad: parcelle.has_road || false,
        phone: parcelle.phone || '',
        createdAt: parcelle.created_at,
        updatedAt: parcelle.updated_at
      }));

      setParcelles(formattedParcelles);
      console.log('✅ Parcelles chargées:', formattedParcelles.length);
    } catch (error) {
      console.error('❌ Erreur générale fetchParcelles:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParcelles();
  }, []);

  const addParcelle = async (
    parcelleData: ParcelleFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('📝 Ajout parcelle:', parcelleData);
      
      // Trouver l'ID de la localisation
      let locationId = null;
      if (parcelleData.location) {
        const { data: locationData, error: locationError } = await supabase
          .from('locations')
          .select('id')
          .eq('name', parcelleData.location)
          .maybeSingle();

        if (locationData && !locationError) {
          locationId = locationData.id;
          console.log('✅ Localisation trouvée:', locationData);
        } else {
          console.warn('⚠️ Localisation non trouvée:', parcelleData.location);
        }
      }

      const insertData = {
        title: parcelleData.title,
        location_id: locationId,
        area: parcelleData.area,
        price: parcelleData.price,
        type: parcelleData.type || 'Résidentiel',
        zoning: parcelleData.zoning || 'Zone urbaine',
        description: parcelleData.description,
        photos: parcelleData.photos || [],
        is_featured: parcelleData.isFeatured || false,
        is_new: parcelleData.isNew || false,
        has_electricity: parcelleData.hasElectricity || false,
        has_water: parcelleData.hasWater || false,
        has_road: parcelleData.hasRoad || false,
        phone: parcelleData.phone || ''
      };

      console.log('📝 Données à insérer:', insertData);

      const { data, error } = await supabase
        .from('parcelles')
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
        console.error('❌ Erreur insertion parcelle:', error);
        throw new Error(`Erreur lors de l'ajout: ${error.message}. Détails: ${JSON.stringify(error)}`);
      }
      
      console.log('✅ Parcelle ajoutée:', data);
      await fetchParcelles();
      showSuccess?.('Parcelle ajoutée', `${parcelleData.title} ajoutée avec succès !`);
      return data;
    } catch (error) {
      console.error('❌ Erreur addParcelle:', error);
      showError?.('Erreur', `Erreur lors de l'ajout: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const updateParcelle = async (
    id: string, 
    parcelleData: ParcelleFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('🔄 Modification parcelle:', id, parcelleData);
      
      // Trouver l'ID de la localisation
      let locationId = null;
      if (parcelleData.location) {
        const { data: locationData, error: locationError } = await supabase
          .from('locations')
          .select('id')
          .eq('name', parcelleData.location)
          .maybeSingle();

        if (locationData && !locationError) {
          locationId = locationData.id;
        }
      }

      const updateData = {
        title: parcelleData.title,
        location_id: locationId,
        area: parcelleData.area,
        price: parcelleData.price,
        type: parcelleData.type,
        zoning: parcelleData.zoning,
        description: parcelleData.description,
        photos: parcelleData.photos,
        is_featured: parcelleData.isFeatured,
        is_new: parcelleData.isNew,
        has_electricity: parcelleData.hasElectricity,
        has_water: parcelleData.hasWater,
        has_road: parcelleData.hasRoad,
        phone: parcelleData.phone
      };

      const { error } = await supabase
        .from('parcelles')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur modification parcelle:', error);
        throw error;
      }
      
      console.log('✅ Parcelle modifiée');
      await fetchParcelles();
      showSuccess?.('Parcelle modifiée', `${parcelleData.title} modifiée avec succès !`);
    } catch (error) {
      console.error('❌ Erreur updateParcelle:', error);
      showError?.('Erreur', `Erreur lors de la modification: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const toggleFeatured = async (id: string) => {
    try {
      const parcelle = parcelles.find(p => p.id === id);
      if (!parcelle) return;

      const { error } = await supabase
        .from('parcelles')
        .update({ is_featured: !parcelle.isFeatured })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleFeatured:', error);
        return;
      }
      
      await fetchParcelles();
    } catch (error) {
      console.error('❌ Erreur toggleFeatured:', error);
    }
  };

  const toggleNew = async (id: string) => {
    try {
      const parcelle = parcelles.find(p => p.id === id);
      if (!parcelle) return;

      const { error } = await supabase
        .from('parcelles')
        .update({ is_new: !parcelle.isNew })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleNew:', error);
        return;
      }
      
      await fetchParcelles();
    } catch (error) {
      console.error('❌ Erreur toggleNew:', error);
    }
  };

  const deleteParcelle = async (
    id: string,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const parcelleToDelete = parcelles.find(p => p.id === id);
      
      const { error } = await supabase
        .from('parcelles')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur suppression parcelle:', error);
        showError?.('Erreur', `Erreur lors de la suppression: ${error.message}`);
        throw error;
      }
      
      console.log('✅ Parcelle supprimée');
      await fetchParcelles();
      
      if (parcelleToDelete) {
        showSuccess?.('Parcelle supprimée', `${parcelleToDelete.title} supprimée avec succès !`);
      } else {
        showSuccess?.('Parcelle supprimée', 'Parcelle supprimée avec succès !');
      }
    } catch (error) {
      console.error('❌ Erreur deleteParcelle:', error);
      throw error;
    }
  };

  const getParcelleById = (id: string) => {
    return parcelles.find(parcelle => parcelle.id === id);
  };

  return {
    parcelles,
    loading,
    addParcelle,
    updateParcelle,
    toggleFeatured,
    toggleNew,
    deleteParcelle,
    getParcelleById,
    refetch: fetchParcelles
  };
};