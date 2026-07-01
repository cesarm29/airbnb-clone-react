import { v4 as uuidv4 } from 'uuid';
import { IUserRepository } from '../../core/ports/outbound/IUserRepository';
import { User, CreateUserInput } from '../../core/domain/entities/User';
import { query } from '../DatabaseConnection';

export class UserRepository implements IUserRepository {
  async create(input: CreateUserInput): Promise<User> {
    const id = uuidv4();
    const result = await query(
      `INSERT INTO users (id, email, password_hash, name, image_url, is_host) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, email, password_hash as "passwordHash", name, image_url as "imageUrl", is_host as "isHost", created_at as "createdAt"`,
      [id, input.email, input.passwordHash, input.name, input.imageUrl || '', input.isHost || false]
    );
    return result.rows[0];
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await query(
      `SELECT id, email, password_hash as "passwordHash", name, image_url as "imageUrl", is_host as "isHost", created_at as "createdAt" FROM users WHERE email = $1`,
      [email]
    );
    return result.rows[0] || null;
  }

  async findById(id: string): Promise<User | null> {
    const result = await query(
      `SELECT id, email, password_hash as "passwordHash", name, image_url as "imageUrl", is_host as "isHost", created_at as "createdAt" FROM users WHERE id = $1`,
      [id]
    );
    return result.rows[0] || null;
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const fields: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (data.email !== undefined) { fields.push(`email = $${idx++}`); values.push(data.email); }
    if (data.name !== undefined) { fields.push(`name = $${idx++}`); values.push(data.name); }
    if (data.imageUrl !== undefined) { fields.push(`image_url = $${idx++}`); values.push(data.imageUrl); }
    if (data.isHost !== undefined) { fields.push(`is_host = $${idx++}`); values.push(data.isHost); }
    if (data.passwordHash !== undefined) { fields.push(`password_hash = $${idx++}`); values.push(data.passwordHash); }
    values.push(id);
    const result = await query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING id, email, password_hash as "passwordHash", name, image_url as "imageUrl", is_host as "isHost", created_at as "createdAt"`,
      values
    );
    return result.rows[0];
  }
}
