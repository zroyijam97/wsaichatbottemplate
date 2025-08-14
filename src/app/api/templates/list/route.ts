import { NextResponse } from 'next/server';
import { firestoreService } from '@/lib/firestoreService';

export async function GET() {
  try {
    // Check if Firestore is configured
    if (!firestoreService.isConfigured()) {
      return NextResponse.json(
        { error: 'Firestore not configured' },
        { status: 500 }
      );
    }
    
    // List templates from Firestore
    const templates = await firestoreService.listTemplates();
    
    return NextResponse.json({ templates });
  } catch (error) {
    console.error('List templates error:', error);
    return NextResponse.json(
      { error: 'Failed to list templates' },
      { status: 500 }
    );
  }
}