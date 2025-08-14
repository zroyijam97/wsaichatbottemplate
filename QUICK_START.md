# Quick Start Guide

Get your Chatbot Template Viewer up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Google account for Firebase

## Step 1: Clone and Install

```bash
# Navigate to the project directory
cd chatbot-template-viewer

# Install dependencies
npm install
```

## Step 2: Firebase Setup (Choose One)

### Option A: Interactive Setup (Recommended)

```bash
npm run setup:firebase
```

Follow the prompts to enter your Firebase configuration.

### Option B: Manual Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)

3. Enable Firestore Database

4. Get your Firebase config from Project Settings > General > Your apps

5. Update `.env.local` with your actual values

## Step 3: Configure Firestore Rules

In Firebase Console > Firestore Database > Rules, use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /templates/{document} {
      allow read, write: if true;
    }
  }
}
```

## Step 4: Start the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Test the Setup

1. Go to the "Template Share" page
2. Look for "Firestore Connected" status
3. Try creating and uploading a template
4. Verify the template appears in your Firebase Console

## Troubleshooting

- **Permission Denied**: Check your Firestore rules
- **Configuration Error**: Verify your `.env.local` file
- **Connection Issues**: Check your internet and Firebase project status

## Next Steps

- Read the full [Firebase Setup Guide](./FIREBASE_SETUP.md)
- Explore the [README](./README.md) for detailed documentation
- Set up production security rules
- Deploy to Vercel or your preferred platform

---

🎉 **You're all set!** Start creating and sharing chatbot templates.