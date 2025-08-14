import { NextResponse } from 'next/server';
import { testConnection, initializeDatabase } from '../../../lib/database';

export async function GET() {
  try {
    const isConnected = await testConnection();
    
    if (isConnected) {
      // Try to initialize database tables
      await initializeDatabase();
      return NextResponse.json({ 
        success: true, 
        message: 'Database connection successful and tables initialized' 
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        error: 'Database connection failed' 
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Database test error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Database test failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}