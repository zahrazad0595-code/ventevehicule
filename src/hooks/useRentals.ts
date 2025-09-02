import { useState, useEffect } from 'react';
import { Rental, RentalFormData } from '../types/rental';
import { initialRentals } from '../data/rentals';

export const useRentals = () => {
  const [rentals, setRentals] = useState<Rental[]>([]);

  useEffect(() => {
    const savedRentals = localStorage.getItem('rentals');
    if (savedRentals) {
      setRentals(JSON.parse(savedRentals));
    } else {
      setRentals(initialRentals);
      localStorage.setItem('rentals', JSON.stringify(initialRentals));
    }
  }, []);

  const saveRentals = (updatedRentals: Rental[]) => {
    setRentals(updatedRentals);
    localStorage.setItem('rentals', JSON.stringify(updatedRentals));
  };

  const addRental = (rentalData: RentalFormData) => {
    const newRental: Rental = {
      id: Date.now().toString(),
      ...rentalData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedRentals = [...rentals, newRental];
    saveRentals(updatedRentals);
    return newRental;
  };

  const updateRental = (id: string, rentalData: RentalFormData) => {
    const updatedRentals = rentals.map(rental =>
      rental.id === id
        ? { ...rental, ...rentalData, updatedAt: new Date().toISOString() }
        : rental
    );
    saveRentals(updatedRentals);
  };

  const toggleFeatured = (id: string) => {
    const updatedRentals = rentals.map(rental =>
      rental.id === id
        ? { ...rental, isFeatured: !rental.isFeatured, updatedAt: new Date().toISOString() }
        : rental
    );
    saveRentals(updatedRentals);
  };

  const toggleNew = (id: string) => {
    const updatedRentals = rentals.map(rental =>
      rental.id === id
        ? { ...rental, isNew: !rental.isNew, updatedAt: new Date().toISOString() }
        : rental
    );
    saveRentals(updatedRentals);
  };

  const deleteRental = (id: string) => {
    const updatedRentals = rentals.filter(rental => rental.id !== id);
    saveRentals(updatedRentals);
  };

  const getRentalById = (id: string) => {
    return rentals.find(rental => rental.id === id);
  };

  return {
    rentals,
    addRental,
    updateRental,
    toggleFeatured,
    toggleNew,
    deleteRental,
    getRentalById
  };
};