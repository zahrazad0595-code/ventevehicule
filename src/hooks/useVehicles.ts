import { useState, useEffect } from 'react';
import { Vehicle, VehicleFormData } from '../types/vehicle';
import { initialVehicles } from '../data/vehicles';

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    const savedVehicles = localStorage.getItem('vehicles');
    if (savedVehicles) {
      setVehicles(JSON.parse(savedVehicles));
    } else {
      setVehicles(initialVehicles);
      localStorage.setItem('vehicles', JSON.stringify(initialVehicles));
    }
  }, []);

  const saveVehicles = (updatedVehicles: Vehicle[]) => {
    setVehicles(updatedVehicles);
    localStorage.setItem('vehicles', JSON.stringify(updatedVehicles));
  };

  const addVehicle = (vehicleData: VehicleFormData) => {
    const newVehicle: Vehicle = {
      id: Date.now().toString(),
      ...vehicleData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedVehicles = [...vehicles, newVehicle];
    saveVehicles(updatedVehicles);
    return newVehicle;
  };

  const updateVehicle = (id: string, vehicleData: VehicleFormData) => {
    const updatedVehicles = vehicles.map(vehicle =>
      vehicle.id === id
        ? { ...vehicle, ...vehicleData, updatedAt: new Date().toISOString() }
        : vehicle
    );
    saveVehicles(updatedVehicles);
  };

  const toggleFeatured = (id: string) => {
    const updatedVehicles = vehicles.map(vehicle =>
      vehicle.id === id
        ? { ...vehicle, isFeatured: !vehicle.isFeatured, updatedAt: new Date().toISOString() }
        : vehicle
    );
    saveVehicles(updatedVehicles);
  };

  const toggleNew = (id: string) => {
    const updatedVehicles = vehicles.map(vehicle =>
      vehicle.id === id
        ? { ...vehicle, isNew: !vehicle.isNew, updatedAt: new Date().toISOString() }
        : vehicle
    );
    saveVehicles(updatedVehicles);
  };

  const deleteVehicle = (id: string) => {
    const updatedVehicles = vehicles.filter(vehicle => vehicle.id !== id);
    saveVehicles(updatedVehicles);
  };

  const getVehicleById = (id: string) => {
    return vehicles.find(vehicle => vehicle.id === id);
  };

  return {
    vehicles,
    addVehicle,
    updateVehicle,
    toggleFeatured,
    toggleNew,
    deleteVehicle,
    getVehicleById
  };
};