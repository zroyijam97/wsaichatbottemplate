import { NextRequest, NextResponse } from 'next/server';
import { saveApiKey, getApiKeys, deleteApiKey, initializeDatabase, testConnection } from '../../../lib/database';
import { validateApiKey } from '../../../lib/crypto';

export async function GET() {
  try {
    // Initialize database first
    await initializeDatabase();
    const keys = await getApiKeys();
    // Don't return the actual encrypted keys, just metadata
    const safeKeys = keys.map(key => ({
      id: key.id,
      name: key.name,
      created_at: key.created_at,
      last_used: key.last_used,
      is_active: key.is_active,
      key_preview: '••••••••••••••••••••••••••••••••••••••••••••••••••••'
    }));
    return NextResponse.json({ success: true, keys: safeKeys });
  } catch (error) {
    console.error('Error fetching API keys:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch API keys' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, apiKey } = await request.json();
    
    if (!name || !apiKey) {
      return NextResponse.json({ success: false, error: 'Name and API key are required' }, { status: 400 });
    }
    
    if (!validateApiKey(apiKey)) {
      return NextResponse.json({ success: false, error: 'Invalid OpenAI API key format' }, { status: 400 });
    }
    
    // Initialize database if needed
    await initializeDatabase();
    
    const id = await saveApiKey(name, apiKey);
    return NextResponse.json({ success: true, id, message: 'API key saved successfully' });
  } catch (error) {
    console.error('Error saving API key:', error);
    return NextResponse.json({ success: false, error: 'Failed to save API key' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }
    
    await deleteApiKey(parseInt(id));
    return NextResponse.json({ success: true, message: 'API key deleted successfully' });
  } catch (error) {
    console.error('Error deleting API key:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete API key' }, { status: 500 });
  }
}