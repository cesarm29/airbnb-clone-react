import { v4 as uuidv4 } from 'uuid';
import { IListingRepository } from '../../core/ports/outbound/IListingRepository';
import { Listing, CreateListingInput } from '../../core/domain/entities/Listing';
import { ListingSearchFilters } from '../../core/ports/inbound/IListingService';
import { query } from '../DatabaseConnection';

function mapRow(row: any): Listing {
  return {
    id: row.id,
    hostId: row.host_id,
    title: row.title,
    description: row.description,
    location: row.location,
    pricePerNight: parseFloat(row.price_per_night),
    images: row.images || [],
    maxGuests: row.max_guests,
    bedrooms: row.bedrooms,
    beds: row.beds,
    bathrooms: row.bathrooms,
    amenities: row.amenities || [],
    propertyType: row.property_type,
    latitude: parseFloat(row.latitude),
    longitude: parseFloat(row.longitude),
    createdAt: row.created_at,
  };
}

export class ListingRepository implements IListingRepository {
  async create(input: CreateListingInput): Promise<Listing> {
    const id = uuidv4();
    const result = await query(
      `INSERT INTO listings (id, host_id, title, description, location, price_per_night, images, max_guests, bedrooms, beds, bathrooms, amenities, property_type, latitude, longitude)
       VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7::text[],$8,$9,$10,$11,$12::text[],$13,$14,$15)
       RETURNING *`,
      [id, input.hostId, input.title, input.description, JSON.stringify(input.location), input.pricePerNight,
       input.images, input.maxGuests, input.bedrooms, input.beds, input.bathrooms,
       input.amenities, input.propertyType, input.latitude, input.longitude]
    );
    return mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Listing | null> {
    const result = await query(`SELECT * FROM listings WHERE id = $1`, [id]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }

  async findByHost(hostId: string): Promise<Listing[]> {
    const result = await query(`SELECT * FROM listings WHERE host_id = $1 ORDER BY created_at DESC`, [hostId]);
    return result.rows.map(mapRow);
  }

  async search(filters: ListingSearchFilters): Promise<Listing[]> {
    let sql = `SELECT * FROM listings WHERE 1=1`;
    const params: any[] = [];
    let idx = 1;

    if (filters.location) {
      sql += ` AND (location->>'city' ILIKE $${idx} OR location->>'state' ILIKE $${idx} OR location->>'country' ILIKE $${idx})`;
      params.push(`%${filters.location}%`);
      idx++;
    }
    if (filters.guests) {
      sql += ` AND max_guests >= $${idx}`;
      params.push(filters.guests);
      idx++;
    }
    if (filters.minPrice !== undefined) {
      sql += ` AND price_per_night >= $${idx}`;
      params.push(filters.minPrice);
      idx++;
    }
    if (filters.maxPrice !== undefined) {
      sql += ` AND price_per_night <= $${idx}`;
      params.push(filters.maxPrice);
      idx++;
    }
    if (filters.propertyType) {
      sql += ` AND property_type = $${idx}`;
      params.push(filters.propertyType);
      idx++;
    }
    if (filters.checkIn && filters.checkOut) {
      sql += ` AND id NOT IN (SELECT listing_id FROM bookings WHERE status != 'CANCELED' AND check_in < $${idx} AND check_out > $${idx+1})`;
      params.push(filters.checkOut, filters.checkIn);
    }

    sql += ` ORDER BY created_at DESC`;
    const result = await query(sql, params);
    return result.rows.map(mapRow);
  }

  async update(id: string, data: Partial<CreateListingInput>): Promise<Listing> {
    const fields: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (data.title !== undefined) { fields.push(`title = $${idx++}`); values.push(data.title); }
    if (data.description !== undefined) { fields.push(`description = $${idx++}`); values.push(data.description); }
    if (data.location !== undefined) { fields.push(`location = $${idx++}::jsonb`); values.push(JSON.stringify(data.location)); }
    if (data.pricePerNight !== undefined) { fields.push(`price_per_night = $${idx++}`); values.push(data.pricePerNight); }
    if (data.images !== undefined) { fields.push(`images = $${idx++}::text[]`); values.push(data.images); }
    if (data.maxGuests !== undefined) { fields.push(`max_guests = $${idx++}`); values.push(data.maxGuests); }
    if (data.bedrooms !== undefined) { fields.push(`bedrooms = $${idx++}`); values.push(data.bedrooms); }
    if (data.beds !== undefined) { fields.push(`beds = $${idx++}`); values.push(data.beds); }
    if (data.bathrooms !== undefined) { fields.push(`bathrooms = $${idx++}`); values.push(data.bathrooms); }
    if (data.amenities !== undefined) { fields.push(`amenities = $${idx++}::text[]`); values.push(data.amenities); }
    if (data.propertyType !== undefined) { fields.push(`property_type = $${idx++}`); values.push(data.propertyType); }
    if (data.latitude !== undefined) { fields.push(`latitude = $${idx++}`); values.push(data.latitude); }
    if (data.longitude !== undefined) { fields.push(`longitude = $${idx++}`); values.push(data.longitude); }
    values.push(id);
    const result = await query(`UPDATE listings SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`, values);
    return mapRow(result.rows[0]);
  }

  async delete(id: string): Promise<void> {
    await query(`DELETE FROM listings WHERE id = $1`, [id]);
  }
}
