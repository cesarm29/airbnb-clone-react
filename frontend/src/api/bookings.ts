import api from './client';
import { Booking } from '../types';

export const createBooking = (data: { listingId: string; checkIn: string; checkOut: string; guests: number }) =>
  api.post<Booking>('/bookings', data);

export const getGuestBookings = () => api.get<Booking[]>('/bookings/guest');

export const getHostBookings = () => api.get<Booking[]>('/bookings/host');

export const cancelBooking = (id: string) =>
  api.put<Booking>(`/bookings/${id}/cancel`);
