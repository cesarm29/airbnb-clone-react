import api from './client';
import { Favorite } from '../types';

export const toggleFavorite = (listingId: string) =>
  api.post<{ favorited: boolean }>('/favorites/toggle', { listingId });

export const getFavorites = () => api.get<Favorite[]>('/favorites');

export const checkFavorite = (listingId: string) =>
  api.get<{ favorited: boolean }>(`/favorites/check/${listingId}`);
