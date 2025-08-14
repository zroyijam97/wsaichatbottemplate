import { NextRequest, NextResponse } from 'next/server';
import { firestoreService } from '@/lib/firestoreService';

export async function POST(request: NextRequest) {
  try {
    const { templateName, templateContent, description } = await request.json();

    if (!templateName || !templateContent) {
      return NextResponse.json(
        { error: 'Template name and content are required' },
        { status: 400 }
      );
    }

    // Check if Firestore is configured
    if (!firestoreService.isConfigured()) {
      return NextResponse.json(
        { error: 'Firestore not configured' },
        { status: 500 }
      );
    }
    
    // Upload template to Firestore
    const success = await firestoreService.uploadTemplate(
      templateName,
      templateContent,
      description
    );
    
    if (success) {
      return NextResponse.json(
        { message: 'Template uploaded successfully' },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: 'Failed to upload template to Firestore' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Upload template error:', error);
    return NextResponse.json(
      { error: 'Failed to upload template' },
      { status: 500 }
    );
  }
}