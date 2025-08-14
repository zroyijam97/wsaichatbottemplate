# Firebase Setup Tutorial

This tutorial will guide you through setting up Firebase for your Chatbot Template Viewer application.

## Prerequisites

- A Google account
- Node.js and npm installed
- The chatbot template viewer project already set up

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "chatbot-template-viewer")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"
6. Wait for the project to be created and click "Continue"

## Step 2: Set Up Firestore Database

1. In your Firebase project console, click on "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" for now (you can configure security rules later)
4. Select a location for your database (choose the one closest to your users)
5. Click "Done"

## Step 3: Register Your Web App

1. In the Firebase project overview, click the web icon (</>) to add a web app
2. Enter an app nickname (e.g., "chatbot-template-viewer-web")
3. Check "Also set up Firebase Hosting" if you plan to deploy to Firebase Hosting (optional)
4. Click "Register app"
5. Copy the Firebase configuration object - you'll need this for the next step

## Step 4: Configure Environment Variables

1. Open your `.env.local` file in the project root
2. Replace the placeholder values with your actual Firebase configuration:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

### How to find these values:

- **API Key**: Found in your Firebase config object as `apiKey`
- **Auth Domain**: Found as `authDomain` (usually `your-project-id.firebaseapp.com`)
- **Project ID**: Found as `projectId` (the ID you chose when creating the project)
- **Storage Bucket**: Found as `storageBucket` (usually `your-project-id.appspot.com`)
- **Messaging Sender ID**: Found as `messagingSenderId`
- **App ID**: Found as `appId`

## Step 5: Configure Firestore Security Rules

1. In the Firebase Console, go to "Firestore Database"
2. Click on the "Rules" tab
3. Replace the default rules with the following for development:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to templates collection
    match /templates/{document} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Important**: These rules allow anyone to read and write to your database. For production, you should implement proper authentication and more restrictive rules.

4. Click "Publish" to save the rules

## Step 6: Set Up Production Security Rules (Recommended)

For a production environment, consider implementing authentication and more secure rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Templates collection with basic validation
    match /templates/{document} {
      allow read: if true; // Anyone can read templates
      allow write: if request.auth != null // Only authenticated users can write
        && request.resource.data.keys().hasAll(['name', 'description', 'content'])
        && request.resource.data.name is string
        && request.resource.data.description is string
        && request.resource.data.content is string;
    }
  }
}
```

## Step 7: Test the Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open your browser and go to `http://localhost:3000`

3. Navigate to the "Template Share" page

4. You should see "Firestore Connected" status instead of connection errors

5. Try uploading a template to test the functionality

## Step 8: Verify Data in Firebase Console

1. Go back to your Firebase Console
2. Navigate to "Firestore Database" > "Data"
3. You should see a "templates" collection with your uploaded templates

## Troubleshooting

### Common Issues:

1. **Permission Denied Errors**:
   - Check that your Firestore security rules allow the operations you're trying to perform
   - Verify that your environment variables are correctly set

2. **Configuration Errors**:
   - Double-check that all environment variables are properly formatted
   - Ensure there are no extra spaces or quotes in your `.env.local` file

3. **Network Errors**:
   - Check your internet connection
   - Verify that your Firebase project is active and not suspended

### Debug Steps:

1. Check the browser console for detailed error messages
2. Verify your Firebase configuration in the Network tab of browser dev tools
3. Test the connection by trying to read from Firestore directly in the Firebase Console

## Optional: Enable Authentication

If you want to add user authentication:

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Choose your sign-in methods (Email/Password, Google, etc.)
4. Update your security rules to require authentication
5. Implement authentication in your React components

## Next Steps

- Set up Firebase Hosting for deployment
- Implement user authentication
- Add more advanced Firestore queries
- Set up Firebase Functions for server-side logic
- Configure Firebase Analytics

## Support

If you encounter issues:
- Check the [Firebase Documentation](https://firebase.google.com/docs)
- Visit the [Firebase Support](https://firebase.google.com/support)
- Review the browser console for specific error messages

---

**Note**: Remember to never commit your actual Firebase configuration values to version control. Always use environment variables and keep your `.env.local` file in your `.gitignore`.