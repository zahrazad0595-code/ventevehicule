import React, { useState } from 'react';
import { PublicHeader } from './components/PublicHeader';
import { PublicView } from './components/PublicView';
import { ParcelleView } from './components/ParcelleView';
import { RentalView } from './components/RentalView';
import { AdminView } from './components/AdminView';
import { LoginForm } from './components/LoginForm';
import { useSupabaseVehicles } from './hooks/useSupabaseVehicles';
import { useSupabaseParcelles } from './hooks/useSupabaseParcelles';
import { useSupabaseRentals } from './hooks/useSupabaseRentals';
import { useSupabaseBrands } from './hooks/useSupabaseBrands';
import { useSupabaseLocations } from './hooks/useSupabaseLocations';
import { useAuth } from './hooks/useAuth';
import { useNotifications } from './hooks/useNotifications';
import { NotificationSystem } from './components/NotificationSystem';

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [publicView, setPublicView] = useState<'vehicles' | 'parcelles' | 'rentals'>('vehicles');
  const [adminView, setAdminView] = useState<'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations'>('admin-vehicles');
  
  // Use hooks for data management
  const { 
    vehicles, 
    addVehicle, 
    updateVehicle, 
    toggleFeatured: toggleVehicleFeatured, 
    toggleNew: toggleVehicleNew, 
    deleteVehicle 
  } = useSupabaseVehicles();
  const { 
    parcelles, 
    addParcelle, 
    updateParcelle, 
    toggleFeatured: toggleParcelleFeature, 
    toggleNew: toggleParcelleNew, 
    deleteParcelle 
  } = useSupabaseParcelles();
  const { 
    rentals, 
    addRental, 
    updateRental, 
    toggleFeatured: toggleRentalFeature, 
    toggleNew: toggleRentalNew, 
    deleteRental 
  } = useSupabaseRentals();
  const { 
    brands, 
    addBrand, 
    updateBrand, 
    toggleActive: toggleBrandActive, 
    deleteBrand 
  } = useSupabaseBrands();
  const { 
    locations, 
    addLocation, 
    updateLocation, 
    toggleActive: toggleLocationActive, 
    deleteLocation 
  } = useSupabaseLocations();
  
  const { user, isAuthenticated, isLoading, login, logout } = useAuth();
  const { notifications, removeNotification, showSuccess, showError, showInfo } = useNotifications();

  const handlePublicViewChange = (view: 'vehicles' | 'parcelles' | 'rentals') => {
    setPublicView(view);
  };

  const handleAdminViewChange = (view: 'admin-vehicles' | 'admin-parcelles' | 'admin-rentals' | 'admin-brands' | 'admin-locations') => {
    setAdminView(view);
  };

  const handleAdminAccess = () => {    
    // Définir la vue par défaut selon le rôle
    if (user?.role === 'vehicle-admin') {
      setAdminView('admin-vehicles');
    } else if (user?.role === 'property-admin') {
      setAdminView('admin-parcelles');
    } else {
      setAdminView('admin-vehicles');
    }
    setIsAdminMode(true);
  };

  const handleBackToPublic = () => {
    setIsAdminMode(false);
  };

  const handleLogout = () => {
    logout();
    setIsAdminMode(false);
    setPublicView('vehicles');
  };

  // Show login form if trying to access admin mode without authentication
  if (isAdminMode && !isAuthenticated) {
    return <LoginForm onLogin={login} isLoading={isLoading} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {!isAdminMode ? (
        <>
          <PublicHeader 
            currentView={publicView} 
            onViewChange={handlePublicViewChange}
            onAdminAccess={handleAdminAccess}
          />
          
          {publicView === 'vehicles' ? (
            <PublicView vehicles={vehicles} brands={brands} />
          ) : publicView === 'parcelles' ? (
            <ParcelleView parcelles={parcelles} locations={locations} />
          ) : (
            <RentalView rentals={rentals} locations={locations} />
          )}
        </>
      ) : (
        <AdminView
          currentView={adminView}
          onViewChange={handleAdminViewChange}
          vehicles={vehicles}
          parcelles={parcelles}
          rentals={rentals}
          brands={brands}
          locations={locations}
          userRole={user?.role || 'vehicle-admin'}
          onAddVehicle={addVehicle}
          onAddVehicle={(data) => addVehicle(data, showSuccess, showError)}
          onUpdateVehicle={(id, data) => updateVehicle(id, data, showSuccess, showError)}
          onToggleFeatured={(id) => toggleVehicleFeatured(id)}
          onToggleNew={(id) => toggleVehicleNew(id)}
          onDeleteVehicle={(id) => deleteVehicle(id, showSuccess, showError)}
          onAddParcelle={(data) => addParcelle(data, showSuccess, showError)}
          onUpdateParcelle={(id, data) => updateParcelle(id, data, showSuccess, showError)}
          onToggleParcelleFeature={(id) => toggleParcelleFeature(id)}
          onToggleParcelleNew={(id) => toggleParcelleNew(id)}
          onDeleteParcelle={(id) => deleteParcelle(id, showSuccess, showError)}
          onAddRental={(data) => addRental(data, showSuccess, showError)}
          onUpdateRental={(id, data) => updateRental(id, data, showSuccess, showError)}
          onToggleRentalFeature={(id) => toggleRentalFeature(id)}
          onToggleRentalNew={(id) => toggleRentalNew(id)}
          onDeleteRental={(id) => deleteRental(id, showSuccess, showError)}
          onAddBrand={(data) => addBrand(data, showSuccess, showError)}
          onUpdateBrand={(id, data) => updateBrand(id, data, showSuccess, showError)}
          onToggleBrandActive={(id) => toggleBrandActive(id)}
          onDeleteBrand={(id) => deleteBrand(id, showSuccess, showError)}
          onAddLocation={(data) => addLocation(data, showSuccess, showError)}
          onUpdateLocation={(id, data) => updateLocation(id, data, showSuccess, showError)}
          onToggleLocationActive={(id) => toggleLocationActive(id)}
          onDeleteLocation={(id) => deleteLocation(id, showSuccess, showError)}
          onLogout={handleLogout}
          userName={user?.name || 'Administrateur'}
          onBackToPublic={handleBackToPublic}
        />
      )}
      
      <NotificationSystem 
        notifications={notifications}
        onRemove={removeNotification}
      />
    </div>
  );
}

export default App;