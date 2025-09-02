import { useState, useEffect } from 'react';
import { Location, LocationFormData } from '../types/location';
import { initialLocations } from '../data/locations';

export const useLocations = () => {
  const [locations, setLocations] = useState<Location[]>([]);

  useEffect(() => {
    const savedLocations = localStorage.getItem('locations');
    if (savedLocations) {
      setLocations(JSON.parse(savedLocations));
    } else {
      setLocations(initialLocations);
      localStorage.setItem('locations', JSON.stringify(initialLocations));
    }
  }, []);

  const saveLocations = (updatedLocations: Location[]) => {
    setLocations(updatedLocations);
    localStorage.setItem('locations', JSON.stringify(updatedLocations));
  };

  const addLocation = (locationData: LocationFormData) => {
    const newLocation: Location = {
      id: Date.now().toString(),
      ...locationData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedLocations = [...locations, newLocation];
    saveLocations(updatedLocations);
    return newLocation;
  };

  const updateLocation = (id: string, locationData: LocationFormData) => {
    const updatedLocations = locations.map(location =>
      location.id === id
        ? { ...location, ...locationData, updatedAt: new Date().toISOString() }
        : location
    );
    saveLocations(updatedLocations);
  };

  const toggleActive = (id: string) => {
    const updatedLocations = locations.map(location =>
      location.id === id
        ? { ...location, isActive: !location.isActive, updatedAt: new Date().toISOString() }
        : location
    );
    saveLocations(updatedLocations);
  };

  const deleteLocation = (id: string) => {
    const updatedLocations = locations.filter(location => location.id !== id);
    saveLocations(updatedLocations);
  };

  const getLocationById = (id: string) => {
    return locations.find(location => location.id === id);
  };

  const getActiveLocations = () => {
    return locations.filter(location => location.isActive);
  };

  return {
    locations,
    addLocation,
    updateLocation,
    toggleActive,
    deleteLocation,
    getLocationById,
    getActiveLocations
  };
};