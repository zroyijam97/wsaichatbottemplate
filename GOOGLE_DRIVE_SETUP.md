# Google Drive Integration Setup Guide

This guide will help you set up Google Drive integration for the Chatbot Template Viewer application. Once configured, all templates will be stored in and retrieved from the admin's Google Drive account.

## Prerequisites

- Google account with Google Drive access
- Google Cloud Console access
- Admin access to the application hosting environment

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter a project name (e.g., "Chatbot Template Storage")
4. Click "Create"

## Step 2: Enable Google Drive API

1. In your Google Cloud project, go to "APIs & Services" → "Library"
2. Search for "Google Drive API"
3. Click on "Google Drive API" and then "Enable"

## Step 3: Create Service Account

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "Service Account"
3. Enter service account details:
   - **Name**: `chatbot-template-service`
   - **Description**: `Service account for chatbot template storage`
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"

## Step 4: Generate Service Account Key

1. In the "Credentials" page, find your service account
2. Click on the service account email
3. Go to the "Keys" tab
4. Click "Add Key" → "Create new key"
5. Select "JSON" format and click "Create"
6. **Important**: Save the downloaded JSON file securely - you'll need it for configuration

## Step 5: Share Google Drive Folder with Service Account

1. Open [Google Drive](https://drive.google.com/)
2. Create a new folder called "Chatbot Templates" (or use existing folder)
3. Right-click the folder → "Share"
4. Add the service account email (from the JSON file, field: `client_email`)
5. Give it "Editor" permissions
6. Click "Send"

## Step 6: Configure Environment Variables

### For Local Development:

1. In your project root, create a `.env.local` file
2. Copy the values from your downloaded JSON file:

```env
GOOGLE_PROJECT_ID=your-project-id
GOOGLE_PRIVATE_KEY_ID=your-private-key-id
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/your-service-account%40your-project.iam.gserviceaccount.com
```

**Important Notes:**
- Replace all placeholder values with actual values from your JSON file
- Keep the quotes around the private key
- Ensure the private key includes `\n` for line breaks

### For Production Deployment:

Set the same environment variables in your hosting platform:

#### Vercel:
1. Go to your project dashboard
2. Settings → Environment Variables
3. Add each variable individually

#### Netlify:
1. Site settings → Environment variables
2. Add each variable

#### Other platforms:
Refer to your hosting provider's documentation for setting environment variables.

## Step 7: Test the Integration

1. Start your development server: `npm run dev`
2. Go to the Template Share page
3. Try uploading a JSON template
4. Check your Google Drive folder - the template should appear there
5. Try downloading a template to ensure it works

## Troubleshooting

### Common Issues:

1. **"Google Drive is not configured" error**
   - Check that all environment variables are set correctly
   - Verify the private key format (should include `\n` for line breaks)

2. **"Failed to connect to Google Drive" error**
   - Ensure the service account has access to the Google Drive folder
   - Check that the Google Drive API is enabled
   - Verify the service account credentials

3. **"Permission denied" error**
   - Make sure you shared the Google Drive folder with the service account email
   - Ensure the service account has "Editor" permissions

4. **Templates not appearing**
   - Check the Google Drive folder for uploaded files
   - Verify the folder name matches "Chatbot Templates"
   - Check browser console for API errors

### Debug Steps:

1. Check the browser console for error messages
2. Verify environment variables are loaded: `console.log(process.env.GOOGLE_CLIENT_EMAIL)`
3. Check the Google Drive folder permissions
4. Test API endpoints directly: `/api/templates/list`

## Security Best Practices

1. **Never commit the service account JSON file to version control**
2. **Use environment variables for all sensitive data**
3. **Regularly rotate service account keys**
4. **Limit service account permissions to only what's needed**
5. **Monitor Google Cloud Console for unusual activity**

## Folder Structure

Once configured, your Google Drive will have:
```
Chatbot Templates/
├── template1.json
├── template2.json
└── template3.json
```

## Migration from localStorage

If you have existing templates in localStorage, they will still work as fallbacks. The application will:
1. First try to load from Google Drive
2. Fall back to localStorage if Google Drive is unavailable
3. Show both Google Drive and localStorage templates in the interface

## Support

If you encounter issues:
1. Check this troubleshooting guide
2. Review the browser console for errors
3. Verify your Google Cloud Console settings
4. Ensure all environment variables are correctly set

For additional help, refer to:
- [Google Drive API Documentation](https://developers.google.com/drive/api)
- [Google Cloud Service Accounts](https://cloud.google.com/iam/docs/service-accounts)