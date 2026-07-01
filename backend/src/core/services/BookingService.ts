import { v4 as uuidv4 } from 'uuid';
import { IBookingService } from '../ports/inbound/IBookingService';
import { IBookingRepository } from '../ports/outbound/IBookingRepository';
import { IListingRepository } from '../ports/outbound/IListingRepository';
import { Booking, CreateBookingInput } from '../domain/entities/Booking';
import { BookingStatus } from '../domain/value-objects/BookingStatus';
import { AppException } from '../domain/exceptions/AppException';

export class BookingService implements IBookingService {
  constructor(
    private bookingRepo: IBookingRepository,
    private listingRepo: IListingRepository,
  ) {}

  async create(input: CreateBookingInput, guestId: string): Promise<Booking> {
    const listing = await this.listingRepo.findById(input.listingId);
    if (!listing) throw new AppException(404, 'Listing not found');

    const checkIn = new Date(input.checkIn);
    const checkOut = new Date(input.checkOut);
    if (checkIn >= checkOut) throw new AppException(400, 'Check-out must be after check-in');

    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / 86400000);
    const totalPrice = nights * listing.pricePerNight;

    const overlaps = await this.bookingRepo.findOverlapping(input.listingId, input.checkIn, input.checkOut);
    if (overlaps.some(b => b.status !== BookingStatus.CANCELED)) {
      throw new AppException(409, 'Dates are not available');
    }

    return this.bookingRepo.create({
      id: uuidv4(),
      listingId: input.listingId,
      guestId,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      guests: input.guests,
      totalPrice,
      status: BookingStatus.CONFIRMED,
      createdAt: new Date().toISOString(),
    });
  }

  async getByGuest(guestId: string): Promise<Booking[]> {
    return this.bookingRepo.findByGuest(guestId);
  }

  async getByHost(hostId: string): Promise<Booking[]> {
    return this.bookingRepo.findByHost(hostId);
  }

  async cancel(id: string, userId: string): Promise<Booking> {
    const booking = await this.bookingRepo.findById(id);
    if (!booking) throw new AppException(404, 'Booking not found');
    if (booking.guestId !== userId) throw new AppException(403, 'Not authorized');
    if (booking.status === BookingStatus.CANCELED) throw new AppException(400, 'Booking already canceled');
    return this.bookingRepo.update(id, { status: BookingStatus.CANCELED });
  }
}
