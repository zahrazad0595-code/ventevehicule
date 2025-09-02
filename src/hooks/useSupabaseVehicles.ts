import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Vehicle, VehicleFormData } from '../types/vehicle';

export const useSupabaseVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVehicles = async () => {
    try {
      console.log('🔄 Récupération des véhicules depuis Supabase...');
      
      const { data, error } = await supabase
        .from('vehicles')
        .select(`
          *,
          brands (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Erreur fetchVehicles:', error);
        return;
      }

      const formattedVehicles: Vehicle[] = (data || []).map(vehicle => ({
        id: vehicle.id,
        brand: vehicle.brands?.name || 'Marque inconnue',
        brandId: vehicle.brand_id,
        model: vehicle.model,
        year: vehicle.year,
        price: vehicle.price,
        mileage: vehicle.mileage || 0,
        fuel: vehicle.fuel || 'Essence',
        transmission: vehicle.transmission || 'Manuelle',
        color: vehicle.color,
        description: vehicle.description,
        photos: Array.isArray(vehicle.photos) ? vehicle.photos as string[] : [],
        isFeatured: vehicle.is_featured || false,
        isNew: vehicle.is_new || false,
        phone: vehicle.phone || '',
        createdAt: vehicle.created_at,
        updatedAt: vehicle.updated_at
      }));

      setVehicles(formattedVehicles);
      console.log('✅ Véhicules chargés:', formattedVehicles.length);
    } catch (error) {
      console.error('❌ Erreur générale fetchVehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const addVehicle = async (
    vehicleData: VehicleFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('📝 Ajout véhicule:', vehicleData);
      
      // Trouver l'ID de la marque
      let brandId = null;
      if (vehicleData.brand) {
        const { data: brandData, error: brandError } = await supabase
          .from('brands')
          .select('id')
          .eq('name', vehicleData.brand)
          .maybeSingle();

        if (brandData && !brandError) {
          brandId = brandData.id;
          console.log('✅ Marque trouvée:', brandData);
        } else {
          console.warn('⚠️ Marque non trouvée:', vehicleData.brand);
        }
      }

      const insertData = {
        brand_id: brandId,
        model: vehicleData.model,
        year: vehicleData.year,
        price: vehicleData.price,
        mileage: vehicleData.mileage || 0,
        fuel: vehicleData.fuel || 'Essence',
        transmission: vehicleData.transmission || 'Manuelle',
        color: vehicleData.color,
        description: vehicleData.description,
        photos: vehicleData.photos || [],
        is_featured: vehicleData.isFeatured || false,
        is_new: vehicleData.isNew || false,
        phone: vehicleData.phone || ''
      };

      console.log('📝 Données à insérer:', insertData);

      const { data, error } = await supabase
        .from('vehicles')
        .insert(insertData)
        .select(`
          *,
          brands (
            id,
            name
          )
        `)
        .single();

      if (error) {
        console.error('❌ Erreur insertion véhicule:', error);
        throw new Error(`Erreur lors de l'ajout: ${error.message}. Détails: ${JSON.stringify(error)}`);
      }
      
      console.log('✅ Véhicule ajouté:', data);
      await fetchVehicles();
      showSuccess?.('Véhicule ajouté', `${vehicleData.brand} ${vehicleData.model} ajouté avec succès !`);
      return data;
    } catch (error) {
      console.error('❌ Erreur addVehicle:', error);
      showError?.('Erreur', `Erreur lors de l'ajout: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const updateVehicle = async (
    id: string, 
    vehicleData: VehicleFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      console.log('🔄 Modification véhicule:', id, vehicleData);
      
      // Trouver l'ID de la marque
      let brandId = null;
      if (vehicleData.brand) {
        const { data: brandData, error: brandError } = await supabase
          .from('brands')
          .select('id')
          .eq('name', vehicleData.brand)
          .maybeSingle();

        if (brandData && !brandError) {
          brandId = brandData.id;
        }
      }

      const updateData = {
        brand_id: brandId,
        model: vehicleData.model,
        year: vehicleData.year,
        price: vehicleData.price,
        mileage: vehicleData.mileage,
        fuel: vehicleData.fuel,
        transmission: vehicleData.transmission,
        color: vehicleData.color,
        description: vehicleData.description,
        photos: vehicleData.photos,
        is_featured: vehicleData.isFeatured,
        is_new: vehicleData.isNew,
        phone: vehicleData.phone
      };

      const { error } = await supabase
        .from('vehicles')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur modification véhicule:', error);
        throw error;
      }
      
      console.log('✅ Véhicule modifié');
      await fetchVehicles();
      showSuccess?.('Véhicule modifié', `${vehicleData.brand} ${vehicleData.model} modifié avec succès !`);
    } catch (error) {
      console.error('❌ Erreur updateVehicle:', error);
      showError?.('Erreur', `Erreur lors de la modification: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const toggleFeatured = async (id: string) => {
    try {
      const vehicle = vehicles.find(v => v.id === id);
      if (!vehicle) return;

      const { error } = await supabase
        .from('vehicles')
        .update({ is_featured: !vehicle.isFeatured })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleFeatured:', error);
        return;
      }
      
      await fetchVehicles();
    } catch (error) {
      console.error('❌ Erreur toggleFeatured:', error);
    }
  };

  const toggleNew = async (id: string) => {
    try {
      const vehicle = vehicles.find(v => v.id === id);
      if (!vehicle) return;

      const { error } = await supabase
        .from('vehicles')
        .update({ is_new: !vehicle.isNew })
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur toggleNew:', error);
        return;
      }
      
      await fetchVehicles();
    } catch (error) {
      console.error('❌ Erreur toggleNew:', error);
    }
  };

  const deleteVehicle = async (
    id: string,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const vehicleToDelete = vehicles.find(v => v.id === id);
      
      const { error } = await supabase
        .from('vehicles')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('❌ Erreur suppression véhicule:', error);
        showError?.('Erreur', `Erreur lors de la suppression: ${error.message}`);
        throw error;
      }
      
      console.log('✅ Véhicule supprimé');
      await fetchVehicles();
      
      if (vehicleToDelete) {
        showSuccess?.('Véhicule supprimé', `${vehicleToDelete.brand} ${vehicleToDelete.model} supprimé avec succès !`);
      } else {
        showSuccess?.('Véhicule supprimé', 'Véhicule supprimé avec succès !');
      }
    } catch (error) {
      console.error('❌ Erreur deleteVehicle:', error);
      throw error;
    }
  };

  const getVehicleById = (id: string) => {
    return vehicles.find(vehicle => vehicle.id === id);
  };

  return {
    vehicles,
    loading,
    addVehicle,
    updateVehicle,
    toggleFeatured,
    toggleNew,
    deleteVehicle,
    getVehicleById,
    refetch: fetchVehicles
  };
};