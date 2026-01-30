# DineDirect - Restaurant Management System

A modern, real-time restaurant ordering and kitchen management system built with React, Firebase, and Tailwind CSS.

## Features

### Customer View
- 🛒 **Browse Menu** - Explore dishes across categories (Starters, Mains, Desserts, Drinks)
- 🔍 **Search & Filter** - Find dishes by name and category
- 🧺 **Shopping Tray** - Add items to cart with quantity management
- 📋 **Live Order Status** - Real-time tracking of order status (Pending → Preparing → Served)
- 💳 **Bill Calculation** - Automatic total with 8% service tax
- 🔐 **Table Authentication** - Secure table-based ordering

### Staff/Kitchen View
- 👨‍🍳 **Orders Hub** - See all incoming orders with item details
- ⏱️ **Order Management** - Update order status (Start Cooking → Mark Served)
- 🤖 **AI Briefing** - Get rush level analysis using Gemini AI
- 📊 **Live Kitchen View** - Color-coded order status (Amber → Blue → Green)
- 🗂️ **Archive Records** - Clean up completed orders

### Authentication
- 📧 **Email/Password** - Traditional sign-up and login
- 🔐 **Google Sign-In** - Quick authentication with Google
- 👤 **Role-Based Access** - Customer or Staff roles
- 🚀 **Anonymous Login** - Browse without account

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Backend**: Firebase (Firestore + Authentication)
- **Icons**: Lucide React
- **AI**: Google Gemini API

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd dine-to-dine
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [firebase.google.com](https://firebase.google.com)
   - Get your Firebase config credentials
   - The app already has credentials in `App.jsx` (update if needed)
   - Enable Firestore Database and Authentication (Email/Password + Google)
   - Add authorized domains in Firebase Console → Authentication → Settings

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

## Usage

### For Customers

1. **Sign Up / Log In**
   - Create account with email & password or use Google Sign-In
   - Select table number (1-60)

2. **Browse Menu**
   - View menu items with prices and descriptions
   - Filter by category or search by dish name

3. **Order**
   - Add items to your tray
   - Adjust quantities (+/-)
   - View total with tax
   - Click "Fire to Kitchen" to submit

4. **Track Order**
   - Click "Live Status" to see order progress
   - See real-time updates as kitchen prepares your food

### For Staff

1. **Sign Up / Log In**
   - Use staff authentication ID (e.g., STAFF001, CHEF01)
   - Available IDs: `STAFF001`, `STAFF002`, `CHEF01`, `MANAGER01`

2. **Manage Orders**
   - View all incoming orders in "Orders Hub"
   - Click "Start Cooking" to begin preparing
   - Click "Mark Served" when dish is ready
   - Archive completed orders

3. **AI Briefing**
   - Click "AI Briefing" button
   - Get rush level analysis and order summary
   - Powered by Google Gemini

## Project Structure

```
dine-to-dine/
├── App.jsx                 # Main React component
├── main.jsx               # React entry point
├── index.html             # HTML template
├── index.css              # Global styles
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
├── package.json           # Dependencies
└── README.md              # This file
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview
```

## Menu Items

The app comes with sample menu items:

**Starters**
- Truffle Fries - $12
- Burrata & Tomato - $16
- Crispy Calamari - $15
- Gyoza Dumplings - $11
- Bruschetta Classico - $10

**Mains**
- Filet Mignon - $42
- Atlantic Salmon - $32
- Mushroom Risotto - $26

**Desserts**
- Lava Cake - $12
- Tiramisu - $11

**Drinks**
- Old Fashioned - $16
- Espresso Martini - $15

## Firebase Setup

### Create Collections

1. **artifacts** → `dine-to-dine-v1` → **public** → **data** → **orders**
   - Stores all customer orders

2. **artifacts** → `dine-to-dine-v1` → **users** → `{userId}` → **profile** → **data**
   - Stores user profile information

### Firestore Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /artifacts/{appId}/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Troubleshooting

### Google Sign-In Popup Closes Immediately

1. Go to Firebase Console → Authentication → Settings
2. Add your hostname to "Authorized domains"
3. You can copy the hostname using the button in the app's login screen

### Port Already in Use

If port 5173 is busy, modify `vite.config.js`:
```js
server: {
  port: 3000,  // Change to different port
  open: true
}
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## Features in Development

- 🎯 Menu customization
- 💬 Customer-Chef chat
- 📱 Mobile app
- 💳 Payment integration
- 📊 Analytics dashboard
- 🔔 Notifications

## License

MIT License - Feel free to use for commercial or personal projects

## Support

For issues or questions, please check:
- Firebase documentation: [firebase.google.com/docs](https://firebase.google.com/docs)
- Vite documentation: [vitejs.dev](https://vitejs.dev)
- React documentation: [react.dev](https://react.dev)

---

Made with ❤️ for restaurants everywhere
