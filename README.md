# Chatbot Template Viewer

A Next.js application for creating, sharing, and managing chatbot templates with Firebase/Firestore integration.

## Features

- 🤖 **Template Creation**: Create custom chatbot templates with business information
- 📤 **Template Sharing**: Upload and share templates with the community
- 📥 **Template Download**: Download and use existing templates
- 🔥 **Firebase Integration**: Secure cloud storage with Firestore
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Clean and intuitive user interface

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Firebase

Run the interactive Firebase setup:

```bash
npm run setup:firebase
```

Or manually configure by following the [Firebase Setup Guide](./FIREBASE_SETUP.md).

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Firebase Configuration

This application uses Firebase Firestore for data storage. You'll need to:

1. Create a Firebase project
2. Enable Firestore Database
3. Configure environment variables
4. Set up security rules

For detailed instructions, see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).

### Environment Variables

Create a `.env.local` file with your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── templates/
│   │       ├── list/route.ts      # List all templates
│   │       ├── upload/route.ts    # Upload new template
│   │       └── download/route.ts  # Download template
│   ├── createtemplate/
│   │   └── page.tsx              # Template creation page
│   ├── templateshare/
│   │   └── page.tsx              # Template sharing page
│   └── layout.tsx                # Root layout
├── lib/
│   ├── firebase.ts               # Firebase configuration
│   └── firestoreService.ts       # Firestore service methods
└── data/
    └── businessTypes.ts          # Business type definitions
```

## API Endpoints

### GET `/api/templates/list`
Retrieve all available templates from Firestore.

**Response:**
```json
{
  "templates": [
    {
      "id": "template_id",
      "name": "Template Name",
      "businessName": "Business Name",
      "businessType": "Business Type",
      "description": "Template description",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "downloads": 0,
      "isPublic": true,
      "source": "firestore"
    }
  ]
}
```

### POST `/api/templates/upload`
Upload a new template to Firestore.

**Request Body:**
```json
{
  "templateName": "My Template",
  "templateContent": "JSON template content",
  "description": "Template description"
}
```

### GET `/api/templates/download`
Download a specific template.

**Query Parameters:**
- `fileId`: Template ID
- `fileName`: Desired file name

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run setup:firebase` - Interactive Firebase setup

## Troubleshooting

### Common Issues

1. **Firebase Permission Errors**
   - Verify your Firestore security rules
   - Check environment variables are correctly set
   - Ensure your Firebase project is active

2. **Template Upload Fails**
   - Check browser console for detailed errors
   - Verify Firebase configuration
   - Ensure Firestore is enabled in your project

3. **Connection Issues**
   - Verify internet connection
   - Check Firebase project status
   - Review browser network tab for failed requests

### Debug Steps

1. Check browser console for errors
2. Verify `.env.local` file exists and has correct values
3. Test Firebase connection in Firebase Console
4. Review Firestore security rules

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the [Firebase Setup Guide](./FIREBASE_SETUP.md)
- Review the troubleshooting section above
- Open an issue on GitHub

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Firebase Documentation](https://firebase.google.com/docs) - Learn about Firebase and Firestore
- [Tailwind CSS](https://tailwindcss.com/docs) - Learn about utility-first CSS framework

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

**Important**: Remember to add your environment variables to your Vercel deployment settings.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# wsaichatbottemplate
