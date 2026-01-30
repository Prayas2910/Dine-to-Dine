# DineDirect - Progressive Web App (PWA) Setup Guide

## What Just Happened

Your restaurant app is now a **Progressive Web App (PWA)**! This means customers can install it on their smartphones like a native app.

---

## 📋 Files Created/Modified

### 1. **manifest.json** ✅
- Tells the phone how to display your app
- App icon, name, theme colors
- Defines app behavior (fullscreen, standalone mode)

### 2. **public/service-worker.js** ✅
- Enables **offline functionality**
- Caches app files for fast loading
- Automatically syncs when back online

### 3. **index.html** ✅ (Updated)
- Added PWA meta tags
- Service Worker registration
- Apple iOS support
- Mobile optimization

---

## 🚀 Quick Start Steps

### Step 1: Run Your App
```bash
npm run dev
```
The app runs on `http://localhost:5173` by default.

### Step 2: Test on Desktop (Chrome/Edge)
1. Open `http://localhost:5173` in browser
2. Press `F12` (DevTools)
3. Look for **"Install"** button in address bar (⬇️ icon)
4. Click it → App installs as desktop app

### Step 3: Test on Android Phone
1. Connect phone to same WiFi as laptop
2. Find your computer's IP: `ipconfig getifaddr en0` (Mac) or `ipconfig` (Windows)
3. On phone, open: `http://YOUR_IP:5173`
4. Browser shows **"Install App"** option
5. Tap it → App appears on home screen

### Step 4: Test on iPhone
1. Open Safari
2. Go to `http://YOUR_IP:5173`
3. Tap **Share** → **Add to Home Screen**
4. App appears like a native app!

---

## ✨ PWA Features Now Available

✅ **Install to Home Screen**
- Android: "Install App" popup
- iPhone: Share → Add to Home Screen
- Desktop: Install button in address bar

✅ **Offline Support**
- Works without internet (menu displays, navigation works)
- Syncs data when connection returns

✅ **Native App Feel**
- No browser UI when installed
- Full screen mode
- App icon on home screen
- Splash screen on launch

✅ **Fast Loading**
- Service worker caches files
- Loads instantly on repeat visits

✅ **Works Everywhere**
- Android phones ✓
- iPhones/iPads ✓
- Windows/Mac desktops ✓
- Tablets ✓

---

## 🔧 Production Deployment

When deploying to production (Vercel, Netlify, Firebase):

### 1. Build the app:
```bash
npm run build
```

### 2. Deploy the `dist/` folder to your hosting

### 3. Ensure service-worker.js is served correctly:
- **Vercel/Netlify**: Automatic ✓
- **Firebase Hosting**: Add to `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "headers": [
      {
        "source": "/service-worker.js",
        "headers": [
          {"key": "Cache-Control", "value": "public, max-age=0, must-revalidate"}
        ]
      }
    ]
  }
}
```

---

## 📱 User Installation Flow

### For Customers (Android):
1. Open browser → Visit restaurant URL
2. Tap "Install" popup
3. App installed to home screen
4. Tap to open like any other app
5. Order food, see live status

### For Staff (Any Device):
1. Login with staff credentials
2. "Install App" option available
3. Kitchen receives orders in dedicated app
4. No phone browser clutter

---

## 🔍 Testing Offline Mode

1. **Install the app** on your phone
2. Open it (should work)
3. **Airplane Mode ON**
4. Try these:
   - ✓ Menu displays (cached)
   - ✓ Navigation works
   - ✓ Can add to cart
   - ✗ Firebase features (orders, login) won't work offline
   - ✓ When online again, data syncs

---

## 🎯 Next Steps (Optional Enhancements)

### Add Notification Support:
```javascript
// In App.jsx - Send push notifications
if ('Notification' in window && Notification.permission === 'granted') {
  new Notification('Order Ready!', {
    body: 'Your food is being served',
    icon: '/icon-192x192.png'
  });
}
```

### Add Update Prompt:
```javascript
// Notify users when app has updates
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  deferredPrompt = e;
});
```

### Custom Splash Screen:
Update `manifest.json` background_color and add splash screen images.

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| **Install button not showing** | Check `manifest.json` is linked in `index.html` |
| **Service worker not working** | Clear browser cache, check DevTools → Application |
| **Offline data lost** | Implement local storage for cart: `localStorage.setItem('cart', JSON.stringify(cart))` |
| **App not updating** | Clear app cache: Settings → Apps → DineDirect → Clear Cache |

---

## 📊 Check PWA Status

**Chrome DevTools:**
1. Press F12
2. Go to **Application** tab
3. Check:
   - ✅ Manifest loaded
   - ✅ Service Worker active
   - ✅ Caches populated

---

## 🎉 You're Done!

Your DineDirect restaurant app is now a fully-functional PWA. Customers can install it on any device and use it like a native app!

**Next:** Deploy to production and share the link!

---

**Questions?** Check the `manifest.json` and `public/service-worker.js` files for configuration options.
