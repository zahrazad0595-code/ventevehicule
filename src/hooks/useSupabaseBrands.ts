import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Brand, BrandFormData } from '../types/brand';

export const useSupabaseBrands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBrands = async () => {
    try {
      const { data, error } = await supabase
        .from('brands')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      const formattedBrands: Brand[] = data.map(brand => ({
        id: brand.id,
        name: brand.name,
        isActive: brand.is_active,
        createdAt: brand.created_at,
        updatedAt: brand.updated_at
      }));

      setBrands(formattedBrands);
    } catch (error) {
      console.error('Error fetching brands:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const addBrand = async (
    brandData: BrandFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const { data, error } = await supabase
        .from('brands')
        .insert({
          name: brandData.name,
          is_active: brandData.isActive
        })
        .select()
        .single();

      if (error) throw error;

      await fetchBrands();
      showSuccess?.('Marque ajoutée', `${brandData.name} ajoutée avec succès !`);
      return data;
    } catch (error) {
      console.error('Error adding brand:', error);
      showError?.('Erreur', `Erreur lors de l'ajout: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const updateBrand = async (
    id: string, 
    brandData: BrandFormData,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const { error } = await supabase
        .from('brands')
        .update({
          name: brandData.name,
          is_active: brandData.isActive
        })
        .eq('id', id);

      if (error) throw error;

      await fetchBrands();
      showSuccess?.('Marque modifiée', `${brandData.name} modifiée avec succès !`);
    } catch (error) {
      console.error('Error updating brand:', error);
      showError?.('Erreur', `Erreur lors de la modification: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const toggleActive = async (id: string) => {
    try {
      const brand = brands.find(b => b.id === id);
      if (!brand) return;

      const { error } = await supabase
        .from('brands')
        .update({ is_active: !brand.isActive })
        .eq('id', id);

      if (error) throw error;

      await fetchBrands();
    } catch (error) {
      console.error('Error toggling active:', error);
      throw error;
    }
  };

  const deleteBrand = async (
    id: string,
    showSuccess?: (title: string, message: string) => void, 
    showError?: (title: string, message: string) => void
  ) => {
    try {
      const brandToDelete = brands.find(b => b.id === id);
      
      const { error } = await supabase
        .from('brands')
        .delete()
        .eq('id', id);

      if (error) throw error;

      await fetchBrands();
      
      if (brandToDelete) {
        showSuccess?.('Marque supprimée', `${brandToDelete.name} supprimée avec succès !`);
      } else {
        showSuccess?.('Marque supprimée', 'Marque supprimée avec succès !');
      }
    } catch (error) {
      console.error('Error deleting brand:', error);
      showError?.('Erreur', `Erreur lors de la suppression: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
      throw error;
    }
  };

  const getBrandById = (id: string) => {
    return brands.find(brand => brand.id === id);
  };

  const getActiveBrands = () => {
    return brands.filter(brand => brand.isActive);
  };

  return {
    brands,
    loading,
    addBrand,
    updateBrand,
    toggleActive,
    deleteBrand,
    getBrandById,
    getActiveBrands,
    refetch: fetchBrands
  };
};