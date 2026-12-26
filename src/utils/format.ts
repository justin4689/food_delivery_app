export const formatPrice = (value: number) => `$ ${value.toFixed(2)}`;

export const formatDistance = (km: number) => `${km.toFixed(1)} km`;

export const formatShipping = (fee: number) => (fee === 0 ? 'Free shipping' : `${formatPrice(fee)} delivery`);

export const formatItems = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`;

export const formatRestaurants = (count: number) => `${count} ${count === 1 ? 'restaurant' : 'restaurants'}`;
