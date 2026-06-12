# Dominique Designs - Architecture Portfolio

A modern, professional architecture and construction portfolio website built with HTML, CSS, JavaScript, and Firebase Authentication.

## Features

✅ **Responsive Design** - Mobile, tablet, and desktop  
✅ **Dark Gray, White & Gold Theme** - Professional architecture aesthetic  
✅ **User Authentication** - Sign up, Login, Password Reset via Firebase  
✅ **Client Dashboard** - Saved projects, favorites, profile management  
✅ **Project Portfolio** - Gallery of architectural designs  
✅ **Contact Form** - Email inquiry system  
✅ **WhatsApp Integration** - Floating chat button  

## Project Structure

```
dominique-designs/
├── index.html              # Home page
├── login.html              # Login page
├── signup.html             # Sign up page
├── dashboard.html          # Client dashboard (protected)
├── assets/
│   ├── css/
│   │   ├── styles.css      # Main stylesheet
│   │   └── auth.css        # Auth pages stylesheet
│   └── js/
│       ├── scripts.js      # Main JavaScript
│       ├── auth.js         # Authentication logic
│       ├── dashboard.js    # Dashboard logic
│       └── firebase-config.js  # Firebase configuration
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## Setup & Installation

### 1. **Firebase Setup**

1. Go to [firebase.google.com/console](https://console.firebase.google.com)
2. Create a new project named "Dominique Designs"
3. Go to **Project Settings** → Copy your web app config
4. Update `assets/js/firebase-config.js` with your credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 2. **Enable Firebase Authentication**

1. In Firebase Console → **Authentication** → **Sign-in method**
2. Enable **Email/Password** authentication
3. Go to **Settings** → Add your deployment domain to Authorized domains:
   - `localhost:3000` (for development)
   - Your Netlify domain (for production)

### 3. **Local Development**

No installation needed! Just open `index.html` in your browser or run a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Then visit: http://localhost:8000
```

## Firebase Credentials Reference

### From Firebase Console → Project Settings:
- **API Key**: `AIza...`
- **Auth Domain**: `project-name.firebaseapp.com`
- **Project ID**: `project-name-xxxxx`
- **Storage Bucket**: `project-name.appspot.com`
- **Messaging Sender ID**: `123456789`
- **App ID**: `1:123456789:web:abcdef...`

## Deployment

### Option 1: Deploy to Netlify

```bash
# Initialize Git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dominique-designs.git
git push -u origin main

# Then:
# 1. Go to netlify.com → "New site from Git"
# 2. Select your GitHub repository
# 3. Add Firebase config as environment variables
# 4. Deploy!
```

### Option 2: Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize Firebase
firebase init hosting

# Deploy
firebase deploy
```

### Option 3: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Pages & Sections

| Page | Purpose |
|------|---------|
| **index.html** | Home page with hero, portfolio, services, gallery |
| **signup.html** | New user registration |
| **login.html** | User login with password reset |
| **dashboard.html** | Protected client dashboard (auth required) |

## Authentication Flow

1. **Sign Up** → Create account → Redirects to Dashboard
2. **Login** → Enter credentials → Option to "Remember Me" → Dashboard
3. **Forgot Password** → Enter email → Firebase sends reset link
4. **Dashboard** → Protected route (redirects to login if not authenticated)
5. **Sign Out** → User logged out and redirected to login

## Customization

### Change Colors
Edit `assets/css/styles.css` CSS variables:
```css
:root {
  --bg: #111111;
  --surface: #1c1c1c;
  --text: #f7f7f7;
  --gold: #c69a55;
}
```

### Update Contact Info
Edit in `index.html` → Contact section:
- Email: `125kwiz33@gmail.com`
- WhatsApp: `+250790157966`
- Location: `Kigali, Rwanda`

### Add Your Projects
Edit `index.html` and `dashboard.html` → Project cards with your actual images and descriptions.

## Browser Support

- ✅ Chrome/Brave (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Security Notes

- 🔐 Passwords are securely stored with Firebase Authentication
- 🔐 Never commit `.env` files with real credentials
- 🔐 Use environment variables for sensitive data
- 🔐 Enable HTTPS on all deployments
- 🔐 Keep Firebase security rules strict (Firestore/Realtime DB)

## Troubleshooting

**"Firebase is not defined"**
→ Make sure `firebase-config.js` is imported before using `auth`

**"Auth domain mismatch"**
→ Add your deployment domain to Firebase Console → Authentication → Settings

**"Module not found"**
→ Use `type="module"` on script tags and ensure imports are correct

## Contact

For questions about the design or portfolio:
- 📧 Email: [125kwiz33@gmail.com](mailto:125kwiz33@gmail.com)
- 📱 WhatsApp: [+250790157966](https://wa.me/250790157966)
- 📍 Location: Kigali, Rwanda

---

**Made with ❤️ by Dominique Designs**
