export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-DJ', {
    style: 'currency',
    currency: 'DJF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

export const formatMileage = (mileage: number): string => {
  return new Intl.NumberFormat('fr-DJ').format(mileage);
};