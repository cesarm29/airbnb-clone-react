import { Booking, CreateBookingInput } from '../../domain/entities/Booking';

export interface IBookingService {
  create(input: CreateBookingInput, guestId: string): Promise<Booking>;
  getByGuest(guestId: string): Promise<Booking[]>;
  getByHost(hostId: string): Promise<Booking[]>;
  cancel(id: string, userId: string): Promise<Booking>;
}
