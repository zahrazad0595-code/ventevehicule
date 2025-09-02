import { useState, useEffect } from 'react';
import { Parcelle, ParcelleFormData } from '../types/parcelle';
import { initialParcelles } from '../data/parcelles';

export const useParcelles = () => {
  const [parcelles, setParcelles] = useState<Parcelle[]>([]);

  useEffect(() => {
    const savedParcelles = localStorage.getItem('parcelles');
    if (savedParcelles) {
      setParcelles(JSON.parse(savedParcelles));
    } else {
      setParcelles(initialParcelles);
      localStorage.setItem('parcelles', JSON.stringify(initialParcelles));
    }
  }, []);

  const saveParcelles = (updatedParcelles: Parcelle[]) => {
    setParcelles(updatedParcelles);
    localStorage.setItem('parcelles', JSON.stringify(updatedParcelles));
  };

  const addParcelle = (parcelleData: ParcelleFormData) => {
    const newParcelle: Parcelle = {
      id: Date.now().toString(),
      ...parcelleData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedParcelles = [...parcelles, newParcelle];
    saveParcelles(updatedParcelles);
    return newParcelle;
  };

  const updateParcelle = (id: string, parcelleData: ParcelleFormData) => {
    const updatedParcelles = parcelles.map(parcelle =>
      parcelle.id === id
        ? { ...parcelle, ...parcelleData, updatedAt: new Date().toISOString() }
        : parcelle
    );
    saveParcelles(updatedParcelles);
  };

  const toggleFeatured = (id: string) => {
    const updatedParcelles = parcelles.map(parcelle =>
      parcelle.id === id
        ? { ...parcelle, isFeatured: !parcelle.isFeatured, updatedAt: new Date().toISOString() }
        : parcelle
    );
    saveParcelles(updatedParcelles);
  };

  const toggleNew = (id: string) => {
    const updatedParcelles = parcelles.map(parcelle =>
      parcelle.id === id
        ? { ...parcelle, isNew: !parcelle.isNew, updatedAt: new Date().toISOString() }
        : parcelle
    );
    saveParcelles(updatedParcelles);
  };

  const deleteParcelle = (id: string) => {
    const updatedParcelles = parcelles.filter(parcelle => parcelle.id !== id);
    saveParcelles(updatedParcelles);
  };

  const getParcelleById = (id: string) => {
    return parcelles.find(parcelle => parcelle.id === id);
  };

  return {
    parcelles,
    addParcelle,
    updateParcelle,
    toggleFeatured,
    toggleNew,
    deleteParcelle,
    getParcelleById
  };
};