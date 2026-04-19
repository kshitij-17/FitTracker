# FitStreak

FitStreak is a mobile-first fitness consistency web application. Keep track of your daily habits and maintain your streak!

## Features

- Google Sign-In and Email/Password authentication
- Goal setup (e.g. workout, steps, sleep)
- Daily check-in (Yes, Partial, No)
- Dashboard with streak and momentum score
- History of all past check-ins
- Mobile-first minimal UI with dark mode and green accents

## Technologies Used

- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Firebase Client SDK
- **Backend**: Node.js, Express (Containerized for Google Cloud Run)
- **Database/Auth**: Firebase Firestore & Firebase Auth

## Getting Started Locally

### 1. Firebase Setup
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Go to **Authentication** -> **Sign-in method** and enable:
   - Email/Password
   - Google
3. Go to **Firestore Database** and create a database. Start in test mode or use these rules:
   ```js
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
         match /{document=**} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }
   }
   ```
4. Register a Web App in your Firebase project settings to get the Firebase configuration object.

### 2. Frontend Configuration
1. Navigate to the `frontend/` directory.
2. Create a `.env` file based on your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
3. Run the following to start the React development server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### 3. Backend Setup
The backend currently serves as an extensible base for future features.
1. Navigate to the `backend/` directory.
2. Run the server:
   ```bash
   cd backend
   npm install
   npm run start
   ```

## Deployment

### Frontend (Firebase Hosting)
1. Install the Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize hosting (if not done): `firebase init hosting`
4. Build the app: `cd frontend && npm run build`
5. Deploy: `firebase deploy --only hosting`

### Backend (Google Cloud Run)
The backend is containerized with Docker.
1. Build the Docker image: `docker build -t fitstreak-backend ./backend`
2. Push to Google Cloud Artifact Registry.
3. Deploy to Google Cloud Run.
Alternatively, use Google Cloud Build with the provided `cloudbuild.yaml`.
