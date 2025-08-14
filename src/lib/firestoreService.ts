import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

interface Template {
  id?: string;
  name: string;
  description: string;
  content: string;
  createdTime: Timestamp;
  modifiedTime: Timestamp;
}

class FirestoreService {
  private collectionName = 'templates';

  async uploadTemplate(templateName: string, templateContent: string, description: string): Promise<{ id: string; name: string; downloadURL: string }> {
    try {
      const now = Timestamp.now();
      const templateData = {
        name: templateName,
        description: description,
        content: templateContent,
        createdTime: now,
        modifiedTime: now
      };

      const docRef = await addDoc(collection(db, this.collectionName), templateData);
      return {
        id: docRef.id,
        name: templateName,
        downloadURL: `templates/${docRef.id}`
      };
    } catch (error) {
      console.error('Error uploading template:', error);
      throw new Error('Failed to upload template');
    }
  }

  async listTemplates(): Promise<Record<string, unknown>[]> {
    try {
      const q = query(
        collection(db, this.collectionName), 
        orderBy('modifiedTime', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      const templates: Record<string, unknown>[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        templates.push({
          id: doc.id,
          name: data.name,
          businessName: data.name,
          businessType: 'Custom Template',
          description: data.description,
          createdAt: data.createdTime?.toDate?.()?.toISOString() || new Date().toISOString(),
          modifiedAt: data.modifiedTime?.toDate?.()?.toISOString() || new Date().toISOString(),
          downloads: 0,
          isPublic: true,
          source: 'firestore'
        });
      });
      
      return templates;
    } catch (error) {
      console.error('Error listing templates:', error);
      return [];
    }
  }

  async downloadTemplate(templateId: string): Promise<string | null> {
    try {
      const docRef = doc(db, this.collectionName, templateId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return data.content || null;
      } else {
        console.error('Template not found');
        return null;
      }
    } catch (error) {
      console.error('Error downloading template:', error);
      return null;
    }
  }

  async deleteTemplate(templateId: string): Promise<boolean> {
    try {
      await deleteDoc(doc(db, this.collectionName, templateId));
      return true;
    } catch (error) {
      console.error('Error deleting template:', error);
      return false;
    }
  }

  isConfigured(): boolean {
    return !!(
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY && 
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    );
  }
}

export const firestoreService = new FirestoreService();
export default FirestoreService;