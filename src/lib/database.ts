import { Pool } from 'pg';
import { encryptApiKey, decryptApiKey } from './crypto';

const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_yE7VxkLFK4Iq@ep-blue-king-ad4rpwrp-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  }
});

export interface ApiKeyRecord {
  id: number;
  name: string;
  encrypted_key: string;
  created_at: Date;
  last_used?: Date;
  is_active: boolean;
}

export async function initializeDatabase() {
  const client = await pool.connect();
  try {
    // Create api_keys table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS api_keys (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        encrypted_key TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_used TIMESTAMP,
        is_active BOOLEAN DEFAULT true
      )
    `);
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function saveApiKey(name: string, apiKey: string): Promise<number> {
  const client = await pool.connect();
  try {
    const encryptedKey = encryptApiKey(apiKey);
    const result = await client.query(
      'INSERT INTO api_keys (name, encrypted_key) VALUES ($1, $2) RETURNING id',
      [name, encryptedKey]
    );
    return result.rows[0].id;
  } catch (error) {
    console.error('Error saving API key:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function getApiKeys(): Promise<ApiKeyRecord[]> {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT id, name, encrypted_key, created_at, last_used, is_active FROM api_keys ORDER BY created_at DESC'
    );
    return result.rows;
  } catch (error) {
    console.error('Error fetching API keys:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function getDecryptedApiKey(id: number): Promise<string | null> {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT encrypted_key FROM api_keys WHERE id = $1 AND is_active = true',
      [id]
    );
    if (result.rows.length === 0) {
      return null;
    }
    return decryptApiKey(result.rows[0].encrypted_key);
  } catch (error) {
    console.error('Error decrypting API key:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function updateApiKeyUsage(id: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(
      'UPDATE api_keys SET last_used = CURRENT_TIMESTAMP WHERE id = $1',
      [id]
    );
  } catch (error) {
    console.error('Error updating API key usage:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function deleteApiKey(id: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(
      'UPDATE api_keys SET is_active = false WHERE id = $1',
      [id]
    );
  } catch (error) {
    console.error('Error deleting API key:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function testConnection(): Promise<boolean> {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
    return true;
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  } finally {
    client.release();
  }
}