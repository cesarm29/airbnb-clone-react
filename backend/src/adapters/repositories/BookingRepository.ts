import { IBookingRepository } from '../../core/ports/outbound/IBookingRepository';
import { Booking } from '../../core/domain/entities/Booking';
import { query } from '../DatabaseConnection';

function mapRow(row: any): Booking {
  return {
    id: row.id,
    listingId: row.listing_id,
    guestId: row.guest_id,
    checkIn: row.check_in,
    checkOut: row.check_out,
    guests: row.guests,
    totalPrice: parseFloat(row.total_price),
    status: row.status,
    createdAt: row.created_at,
  };
}

export class BookingRepository implements IBookingRepository {
  async create(input: any): Promise<Booking> {
    const result = await query(
      `INSERT INTO bookings (id, listing_id, guest_id, check_in, check_out, guests, total_price, status, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [input.id, input.listingId, input.guestId, input.checkIn, input.checkOut, input.guests, input.totalPrice, input.status, input.createdAt]
    );
    return mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Booking | null> {
    const result = await query(`SELECT * FROM bookings WHERE id = $1`, [id]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }

  async findByGuest(guestId: string): Promise<Booking[]> {
    const result = await query(`SELECT * FROM bookings WHERE guest_id = $1 ORDER BY created_at DESC`, [guestId]);
    return result.rows.map(mapRow);
  }

  async findByListing(listingId: string): Promise<Booking[]> {
    const result = await query(`SELECT * FROM bookings WHERE listing_id = $1`, [listingId]);
    return result.rows.map(mapRow);
  }

  async findByHost(hostId: string): Promise<Booking[]> {
    const result = await query(
      `SELECT b.* FROM bookings b JOIN listings l ON b.listing_id = l.id WHERE l.host_id = $1 ORDER BY b.created_at DESC`,
      [hostId]
    );
    return result.rows.map(mapRow);
  }

  async update(id: string, data: Partial<Booking>): Promise<Booking> {
    const fields: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (data.status !== undefined) { fields.push(`status = $${idx++}`); values.push(data.status); }
    if (data.checkIn !== undefined) { fields.push(`check_in = $${idx++}`); values.push(data.checkIn); }
    if (data.checkOut !== undefined) { fields.push(`check_out = $${idx++}`); values.push(data.checkOut); }
    if (data.totalPrice !== undefined) { fields.push(`total_price = $${idx++}`); values.push(data.totalPrice); }
    values.push(id);
    const result = await query(`UPDATE bookings SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`, values);
    return mapRow(result.rows[0]);
  }

  async findOverlapping(listingId: string, checkIn: string, checkOut: string, excludeId?: string): Promise<Booking[]> {
    let sql = `SELECT * FROM bookings WHERE listing_id = $1 AND check_in < $2 AND check_out > $3 AND status != 'CANCELED'`;
    const params: any[] = [listingId, checkOut, checkIn];
    if (excludeId) {
      sql += ` AND id != $4`;
      params.push(excludeId);
    }
    const result = await query(sql, params);
    return result.rows.map(mapRow);
  }
}
