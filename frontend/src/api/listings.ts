import api from './client';
import { Listing } from '../types';

export const createListing = (data: any) => api.post<Listing>('/listings', data);

export const searchListings = (params: Record<string, any>) =>
  api.get<Listing[]>('/listings/search', { params });

export const getListing = (id: string) => api.get<Listing>(`/listings/${id}`);

export const getHostListings = (hostId: string) =>
  api.get<Listing[]>(`/listings/host/${hostId}`);

export const updateListing = (id: string, data: any) =>
  api.put<Listing>(`/listings/${id}`, data);

export const deleteListing = (id: string) =>
  api.delete(`/listings/${id}`);
