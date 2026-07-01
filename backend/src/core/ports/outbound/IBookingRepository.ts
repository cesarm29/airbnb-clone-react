import { Booking, CreateBookingInput } from '../../domain/entities/Booking';
import { BookingStatus } from '../../domain/value-objects/BookingStatus';

export interface IBookingRepository {
  create(input: CreateBookingInput & { id: string; status: BookingStatus; totalPrice: number; createdAt: string }): Promise<Booking>;
  findById(id: string): Promise<Booking | null>;
  findByGuest(guestId: string): Promise<Booking[]>;
  findByListing(listingId: string): Promise<Booking[]>;
  findByHost(hostId: string): Promise<Booking[]>;
  update(id: string, data: Partial<Booking>): Promise<Booking>;
  findOverlapping(listingId: string, checkIn: string, checkOut: string, excludeId?: string): Promise<Booking[]>;
}
