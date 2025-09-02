import { useState, useEffect } from 'react';
import { Brand, BrandFormData } from '../types/brand';
import { initialBrands } from '../data/brands';

export const useBrands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);

  useEffect(() => {
    const savedBrands = localStorage.getItem('brands');
    if (savedBrands) {
      setBrands(JSON.parse(savedBrands));
    } else {
      setBrands(initialBrands);
      localStorage.setItem('brands', JSON.stringify(initialBrands));
    }
  }, []);

  const saveBrands = (updatedBrands: Brand[]) => {
    setBrands(updatedBrands);
    localStorage.setItem('brands', JSON.stringify(updatedBrands));
  };

  const addBrand = (brandData: BrandFormData) => {
    const newBrand: Brand = {
      id: Date.now().toString(),
      ...brandData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedBrands = [...brands, newBrand];
    saveBrands(updatedBrands);
    return newBrand;
  };

  const updateBrand = (id: string, brandData: BrandFormData) => {
    const updatedBrands = brands.map(brand =>
      brand.id === id
        ? { ...brand, ...brandData, updatedAt: new Date().toISOString() }
        : brand
    );
    saveBrands(updatedBrands);
  };

  const toggleActive = (id: string) => {
    const updatedBrands = brands.map(brand =>
      brand.id === id
        ? { ...brand, isActive: !brand.isActive, updatedAt: new Date().toISOString() }
        : brand
    );
    saveBrands(updatedBrands);
  };

  const deleteBrand = (id: string) => {
    const updatedBrands = brands.filter(brand => brand.id !== id);
    saveBrands(updatedBrands);
  };

  const getBrandById = (id: string) => {
    return brands.find(brand => brand.id === id);
  };

  const getActiveBrands = () => {
    return brands.filter(brand => brand.isActive);
  };

  return {
    brands,
    addBrand,
    updateBrand,
    toggleActive,
    deleteBrand,
    getBrandById,
    getActiveBrands
  };
};