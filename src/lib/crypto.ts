import CryptoJS from 'crypto-js';

const SECRET_KEY = process.env.ENCRYPTION_SECRET || 'default-secret-key-change-in-production';

export function encryptApiKey(apiKey: string): string {
  return CryptoJS.AES.encrypt(apiKey, SECRET_KEY).toString();
}

export function decryptApiKey(encryptedKey: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedKey, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}

export function validateApiKey(apiKey: string): boolean {
  // Basic OpenAI API key validation
  return apiKey.startsWith('sk-') && apiKey.length > 20;
}