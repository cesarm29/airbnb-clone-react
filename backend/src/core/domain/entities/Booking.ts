import { BookingStatus } from '../value-objects/BookingStatus';

export interface Booking {
  id: string;
  listingId: string;
  guestId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

export type CreateBookingInput = Omit<Booking, 'id' | 'status' | 'totalPrice' | 'createdAt'>;
