import { NextRequest, NextResponse } from 'next/server';
import { firestoreService } from '@/lib/firestoreService';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get('fileId');
    const fileName = searchParams.get('fileName');

    if (!fileId) {
      return NextResponse.json(
        { error: 'Missing fileId parameter' },
        { status: 400 }
      );
    }

    // Check if Firestore is configured
    if (!firestoreService.isConfigured()) {
      return NextResponse.json(
        { error: 'Firestore is not configured. Please contact admin.' },
        { status: 500 }
      );
    }

    // Download template from Firestore
    const templateContent = await firestoreService.downloadTemplate(fileId);
    
    if (!templateContent) {
      return NextResponse.json(
        { error: 'Template not found or failed to download' },
        { status: 404 }
      );
    }

    // Return the file as a download
    const response = new NextResponse(templateContent, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="${fileName || 'template.json'}"`,
      },
    });

    return response;
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}