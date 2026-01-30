import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  signInAnonymously
} from 'firebase/auth';
import {
  Utensils,
  ShoppingCart,
  CheckCircle2,
  Clock,
  Plus,
  Minus,
  X,
  ChefHat,
  LogOut,
  Trash2,
  Lock,
  Users,
  Search,
  Sparkles,
  BrainCircuit,
  Loader2,
  Mail,
  UserPlus,
  LogIn,
  Hash,
  ArrowRight,
  Chrome,
  ListTodo,
  ChefHatIcon,
  Globe,
  CheckCircle,
  Copy,
  Download
} from 'lucide-react';

// ============================================================================
// CONFIGURATION
// ============================================================================

// Connected to user project: dine-to-dine
const firebaseConfig = {
  apiKey: "AIzaSyB9cgzHt8O1vh8IC-oROFIbUFshxPtalho",
  authDomain: "dine-to-dine.firebaseapp.com",
  projectId: "dine-to-dine",
  storageBucket: "dine-to-dine.firebasestorage.app",
  messagingSenderId: "916685263541",
  appId: "1:916685263541:web:43720576672f02364664fc",
  measurementId: "G-M6V54RPZBH"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
const appId = typeof __app_id !== 'undefined' ? __app_id : 'dine-to-dine-v1';
const apiKeyGemini = "AIzaSyDefctlb80Kui_6cnDBjU7YsD2VelDsFKU";

const AUTHORIZED_STAFF_IDS = ['STAFF001', 'STAFF002', 'CHEF01', 'MANAGER01'];


// Menu Data - Clean List with Verified Images (57 items total)
const MENU_ITEMS = [
  // STARTERS (15 items)
  { id: 's1', name: 'Truffle Fries', price: 12, category: 'Starters', description: 'Hand-cut fries with parmesan and black truffle oil.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
  { id: 's2', name: 'Burrata & Tomato', price: 16, category: 'Starters', description: 'Creamy burrata, heirloom tomatoes, basil oil.', image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400' },
  { id: 's3', name: 'Crispy Calamari', price: 15, category: 'Starters', description: 'Served with spicy marinara and lemon aioli.', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400' },
  { id: 's4', name: 'Gyoza Dumplings', price: 11, category: 'Starters', description: 'Pan-seared pork dumplings with soy dipping sauce.', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=400' },
  { id: 's5', name: 'Bruschetta Classico', price: 10, category: 'Starters', description: 'Grilled sourdough, tomato, garlic, and balsamic.', image: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?w=400' },
  { id: 's6', name: 'Honey Garlic Wings', price: 14, category: 'Starters', description: 'Crispy wings tossed in sweet and savory garlic glaze.', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400' },
  { id: 's7', name: 'Stuffed Mushrooms', price: 13, category: 'Starters', description: 'Button mushrooms filled with herb cream cheese.', image: 'https://images.unsplash.com/photo-1610393742736-72b0185368dc?w=400' },
  { id: 's8', name: 'Shrimp Cocktail', price: 18, category: 'Starters', description: 'Chilled jumbo shrimp with zesty house cocktail sauce.', image: 'https://images.unsplash.com/photo-1626509653296-33923a9d9095?w=400' },
  { id: 's9', name: 'Spring Rolls', price: 9, category: 'Starters', description: 'Crispy vegetable rolls with sweet chili dip.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
  { id: 's10', name: 'Caprese Skewers', price: 11, category: 'Starters', description: 'Mozzarella, cherry tomatoes, and fresh basil leaves.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
  { id: 's11', name: 'Onion Rings', price: 8, category: 'Starters', description: 'Beer-battered thick cut onions with ranch sauce.', image: 'https://images.unsplash.com/photo-1639024471283-035188801981?w=400' },
  { id: 's12', name: 'Beef Carpaccio', price: 19, category: 'Starters', description: 'Thinly sliced beef, capers, arugula, and parmesan.', image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400' },
  { id: 's13', name: 'Garlic Bread', price: 7, category: 'Starters', description: 'Toasted baguette with roasted garlic butter.', image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400' },
  { id: 's14', name: 'Mini Tacos', price: 13, category: 'Starters', description: 'Three soft tacos with seasoned chicken and salsa.', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400' },
  { id: 's15', name: 'Crab Cakes', price: 22, category: 'Starters', description: 'Jumbo lump crab with remoulade sauce.', image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=400' },

  // MAINS (15 items)
  { id: 'm1', name: 'Filet Mignon', price: 42, category: 'Mains', description: '8oz tenderloin, garlic mash, red wine reduction.', image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?w=400' },
  { id: 'm2', name: 'Atlantic Salmon', price: 32, category: 'Mains', description: 'Pan-seared, lemon asparagus, wild rice.', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400' },
  { id: 'm3', name: 'Mushroom Risotto', price: 26, category: 'Mains', description: 'Creamy rice with wild forest mushrooms.', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400' },
  { id: 'm4', name: 'Lamb Chops', price: 38, category: 'Mains', description: 'Herb-crusted lamb with mint jelly and potatoes.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
  { id: 'm5', name: 'Chicken Alfredo', price: 24, category: 'Mains', description: 'Creamy fettuccine with grilled chicken breast.', image: 'https://images.unsplash.com/photo-1645112481355-0016e2b74b91?w=400' },
  { id: 'm6', name: 'Lobster Ravioli', price: 34, category: 'Mains', description: 'Handmade pasta in a lobster bisque sauce.', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400' },
  { id: 'm7', name: 'Wagyu Burger', price: 25, category: 'Mains', description: 'Premium beef, truffle aioli, and brioche bun.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 'm8', name: 'Duck Confit', price: 36, category: 'Mains', description: 'Slow-cooked duck leg with cherry glaze.', image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400' },
  { id: 'm9', name: 'Sea Bass', price: 39, category: 'Mains', description: 'Chilled sea bass with ginger-soy broth.', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
  { id: 'm10', name: 'Ribeye Steak', price: 45, category: 'Mains', description: '12oz marbled beef with garlic butter.', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400' },
  { id: 'm11', name: 'Eggplant Parmesan', price: 20, category: 'Mains', description: 'Layered eggplant with mozzarella and marinara.', image: 'https://images.unsplash.com/photo-1626202133282-f8502c70851f?w=400' },
  { id: 'm12', name: 'Pork Belly', price: 28, category: 'Mains', description: 'Crispy skin with maple apple slaw.', image: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?w=400' },
  { id: 'm13', name: 'Pad Thai Shrimp', price: 22, category: 'Mains', description: 'Traditional rice noodles with jumbo shrimp.', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400' },
  { id: 'm14', name: 'Vegetable Curry', price: 19, category: 'Mains', description: 'Seasonal veggies in coconut spice blend.', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400' },
  { id: 'm15', name: 'Miso Ramen', price: 20, category: 'Mains', description: 'Rich miso broth with pork belly and egg.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },

  // DESSERTS (12 items)
  { id: 'd1', name: 'Lava Cake', price: 12, category: 'Desserts', description: 'Warm center, vanilla bean gelato.', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400' },
  { id: 'd2', name: 'Tiramisu', price: 11, category: 'Desserts', description: 'Classic Italian coffee-soaked cake.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  { id: 'd3', name: 'NY Cheesecake', price: 13, category: 'Desserts', description: 'Rich cheesecake with berry coulis.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400' },
  { id: 'd4', name: 'Creme Brulee', price: 10, category: 'Desserts', description: 'Creamy custard with burnt sugar top.', image: 'https://images.unsplash.com/photo-1470333738027-50dc62d1d727?w=400' },
  { id: 'd5', name: 'Apple Crumble', price: 11, category: 'Desserts', description: 'Warm apples with spiced oat topping.', image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=400' },
  { id: 'd6', name: 'Panna Cotta', price: 9, category: 'Desserts', description: 'Italian cream with mango puree.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
  { id: 'd7', name: 'Macaron Box', price: 15, category: 'Desserts', description: 'Assorted flavors from our bakery.', image: 'https://images.unsplash.com/photo-1569864358642-9d16197022c3?w=400' },
  { id: 'd8', name: 'Brownie Sundae', price: 12, category: 'Desserts', description: 'Warm fudge brownie with nuts.', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400' },
  { id: 'd9', name: 'Lemon Tart', price: 10, category: 'Desserts', description: 'Tangy lemon curd in shortcrust.', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400' },
  { id: 'd10', name: 'Sorbet Trio', price: 9, category: 'Desserts', description: 'Lemon, Raspberry, and Passionfruit.', image: 'https://images.unsplash.com/photo-1505394033343-4edaf11211fe?w=400' },
  { id: 'd11', name: 'Baklava', price: 11, category: 'Desserts', description: 'Layers of filo with honey and pistachios.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400' },
  { id: 'd12', name: 'Banoffee Pie', price: 11, category: 'Desserts', description: 'Banana, cream, and toffee on biscuit base.', image: 'https://images.unsplash.com/photo-1535927082727-1b28da9daaa7?w=400' },
  { id: 'd13', name: 'Red Velvet Cake', price: 12, category: 'Desserts', description: 'Velvety sponge with cream cheese frosting.', image: 'https://images.unsplash.com/photo-1586788680434-30d324631ffc?w=400' },
  { id: 'd14', name: 'Churros', price: 10, category: 'Desserts', description: 'Cinnamon sugar dusted with chocolate dip.', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400' },
  { id: 'd15', name: 'Fruit Platter', price: 14, category: 'Desserts', description: 'Fresh seasonal exotic fruits.', image: 'https://images.unsplash.com/photo-1490818387583-1baba5e6382b?w=400' },
  { id: 'd16', name: 'Key Lime Pie', price: 11, category: 'Desserts', description: 'Tart lime custard on graham cracker crust.', image: 'https://images.unsplash.com/photo-1535927082727-1b28da9daaa7?w=400' },
  { id: 'd17', name: 'Eclair Set', price: 13, category: 'Desserts', description: 'Chocolate and vanilla pastry cream puffs.', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400' },
  { id: 'd18', name: 'Creme Caramel', price: 10, category: 'Desserts', description: 'Smooth flan with rich amber caramel.', image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=400' },
  { id: 'd19', name: 'Sticky Date Pudding', price: 12, category: 'Desserts', description: 'Warm cake with butterscotch sauce.', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400' },
  { id: 'd20', name: 'Profiteroles', price: 12, category: 'Desserts', description: 'Cream filled choux with chocolate drizzle.', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400' },
  { id: 'd21', name: 'Affogato', price: 8, category: 'Desserts', description: 'Vanilla gelato "drowned" in espresso.', image: 'https://images.unsplash.com/photo-1594631252845-29fc4586c55c?w=400' },
  { id: 'd12', name: 'Cannoli', price: 9, category: 'Desserts', description: 'Crispy shell with ricotta cream.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },

  // DRINKS (15 items)
  { id: 'b1', name: 'Old Fashioned', price: 16, category: 'Drinks', description: 'Bourbon, bitters, orange zest.', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400' },
  { id: 'b2', name: 'Espresso Martini', price: 15, category: 'Drinks', description: 'Vodka, fresh espresso, coffee liqueur.', image: 'https://images.unsplash.com/photo-1545438102-799c3991ffb2?w=400' },
  { id: 'b3', name: 'Margarita', price: 14, category: 'Drinks', description: 'Tequila, lime, and agave nectar.', image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400' },
  { id: 'b4', name: 'Mojito', price: 14, category: 'Drinks', description: 'White rum, mint, lime, and soda.', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400' },
  { id: 'b5', name: 'Pina Colada', price: 15, category: 'Drinks', description: 'Rum, coconut cream, and pineapple.', image: 'https://images.unsplash.com/photo-1526399232581-2ab580858dc8?w=400' },
  { id: 'b6', name: 'Craft IPA', price: 9, category: 'Drinks', description: 'Local brewery selection.', image: 'https://images.unsplash.com/photo-1532634710-c09a888c387b?w=400' },
  { id: 'b7', name: 'Chardonnay', price: 13, category: 'Drinks', description: 'Oaked white wine (Glass).', image: 'https://images.unsplash.com/photo-1553077176-e33a214b3ef7?w=400' },
  { id: 'b8', name: 'Cabernet Sauvignon', price: 14, category: 'Drinks', description: 'Napa Valley Reserve (Glass).', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400' },
  { id: 'b9', name: 'Prosecco', price: 13, category: 'Drinks', description: 'Sparkling Italian white wine.', image: 'https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=400' },
  { id: 'b10', name: 'Virgin Mojito', price: 9, category: 'Drinks', description: 'Refreshing mint and lime mocktail.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400' },
  { id: 'b11', name: 'Berry Smoothie', price: 8, category: 'Drinks', description: 'Fresh seasonal berries and yogurt.', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400' },
  { id: 'b12', name: 'Cappuccino', price: 6, category: 'Drinks', description: 'Artisan roasted beans.', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
  { id: 'b13', name: 'Matcha Latte', price: 7, category: 'Drinks', description: 'Ceremonial grade Japanese matcha.', image: 'https://images.unsplash.com/photo-1536417132477-d740fc99dc65?w=400' },
  { id: 'b14', name: 'Iced Peach Tea', price: 6, category: 'Drinks', description: 'House-brewed tea with peach puree.', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
  { id: 'b15', name: 'Fresh Lemonade', price: 6, category: 'Drinks', description: 'Hand-squeezed lemons and mint.', image: 'https://images.unsplash.com/photo-1523677012304-3c7c89a2e9a9?w=400' },
];


const CATEGORIES = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const callGemini = async (prompt, systemInstruction = "You are a helpful restaurant assistant.") => {
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] }
  };

  const fetchWithRetry = async (retries = 5, delay = 1000) => {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKeyGemini}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
      if (retries > 0) {
        await new Promise(res => setTimeout(res, delay));
        return fetchWithRetry(retries - 1, delay * 2);
      }
      throw error;
    }
  };

  return await fetchWithRetry();
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  // PWA Install State
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  // Auth State
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [roleMode, setRoleMode] = useState('customer');

  // Form Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [staffId, setStaffId] = useState('');
  const [tableNumber, setTableNumber] = useState('');

  // App State
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [notification, setNotification] = useState(null);

  // AI State
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [aiInput, setAiInput] = useState('');
  const [showAiModal, setShowAiModal] = useState(false);

  // Staff Navigation State
  const [staffView, setStaffView] = useState('orders');

  // =========================================================================
  // EFFECTS
  // =========================================================================

  // PWA Install Handler
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Check if already installed
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    });

    // Check display mode to detect if installed
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallApp = async () => {
    if (installPrompt) {
      // Browser supports install prompt
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        notify("DineDirect installed! Check your home screen 🎉");
      }
      setInstallPrompt(null);
    } else {
      // Fallback: Show manual instructions
      notify("📱 Tap browser menu (⋮) → Install app or Add to Home Screen", "info");
    }
  };

  // Authentication Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const profileRef = doc(db, 'artifacts', appId, 'users', currentUser.uid, 'profile', 'data');
          const profileSnap = await getDoc(profileRef);
          if (profileSnap.exists()) {
            setUserProfile(profileSnap.data());
          } else {
            setUserProfile(null);
          }
        } catch (err) {
          console.error("Profile Fetch Error:", err);
          setUserProfile(null);
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Data Listeners
  useEffect(() => {
    if (!user || !userProfile) return;

    const ordersRef = collection(db, 'artifacts', appId, 'public', 'data', 'orders');
    const unsubscribe = onSnapshot(ordersRef, (snapshot) => {
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setOrders(data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
    }, (error) => {
      if (error.code !== 'permission-denied') console.error("Snapshot error:", error);
    });

    return () => unsubscribe();
  }, [user, userProfile]);

  // =========================================================================
  // EVENT HANDLERS
  // =========================================================================

  const notify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (authMode === 'signup') {
        if (roleMode === 'staff' && !AUTHORIZED_STAFF_IDS.includes(staffId.toUpperCase())) {
          throw new Error("Invalid Staff ID.");
        }
        if (roleMode === 'customer' && (!tableNumber || tableNumber < 1 || tableNumber > 60)) {
          throw new Error("Select a table (1-60).");
        }

        const cred = await createUserWithEmailAndPassword(auth, email, password);
        const profileData = {
          role: roleMode,
          email: email,
          table: roleMode === 'customer' ? tableNumber : null,
          staffId: roleMode === 'staff' ? staffId.toUpperCase() : null,
          createdAt: serverTimestamp()
        };
        await setDoc(doc(db, 'artifacts', appId, 'users', cred.user.uid, 'profile', 'data'), profileData);
        setUserProfile(profileData);
        notify("Account created successfully!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        notify("Welcome back!");
      }
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setLoading(false);
    }
  };
  
  const handleGoogleLogin = async () => {
    try {
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, googleProvider);
      const profileRef = doc(db, 'artifacts', appId, 'users', result.user.uid, 'profile', 'data');
      const profileSnap = await getDoc(profileRef);

      if (profileSnap.exists()) {
        setUserProfile(profileSnap.data());
        notify("Logged in with Google!");
      } else {
        notify("Google login success! Complete your profile to continue.");
      }
    } catch (err) {
      if (err.code === 'auth/popup-blocked') {
        notify("Popup blocked! Enable popups to use Google Login.", "error");
      } else if (err.code === 'auth/unauthorized-domain') {
        notify(`Authorized Domain error. Check the hostname box at the bottom of the page.`, "error");
      } else {
        notify(err.message, "error");
      }
    }
  };

  const handleProfileComplete = async (e) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      if (roleMode === 'staff' && !AUTHORIZED_STAFF_IDS.includes(staffId.toUpperCase())) {
        throw new Error("Invalid Staff ID.");
      }
      if (roleMode === 'customer' && (!tableNumber || tableNumber < 1 || tableNumber > 60)) {
        throw new Error("Select a table (1-60).");
      }
      const profileData = {
        role: roleMode,
        email: user.email || 'Google User',
        table: roleMode === 'customer' ? tableNumber : null,
        staffId: roleMode === 'staff' ? staffId.toUpperCase() : null,
        createdAt: serverTimestamp()
      };
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'profile', 'data'), profileData);
      setUserProfile(profileData);
      notify("Setup complete!");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setCart([]);
    setUserProfile(null);
    notify("Logged out successfully");
  };

  const copyHostname = async () => {
    const hostname = window.location.hostname;
    try {
      await navigator.clipboard.writeText(hostname);
      notify("Hostname copied! Add it to Firebase Authorized Domains.");
    } catch (err) {
      notify("Failed to copy. Please copy manually: " + hostname, "error");
    }
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
    notify(`Added ${item.name}`);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(i =>
      i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
    ).filter(i => i.quantity > 0));
  };

  const placeOrder = async () => {
    if (!user || !userProfile || cart.length === 0) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'orders'), {
        table: userProfile.table || 'Walk-in',
        items: cart,
        total: cart.reduce((s, i) => s + (i.price * i.quantity), 0),
        status: 'pending',
        createdAt: serverTimestamp(),
        userId: user.uid
      });
      setCart([]);
      setShowCart(false);
      setShowOrders(true);
      notify("Order fired to kitchen!");
    } catch (e) {
      notify("Order failed. Please check connection.", "error");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'orders', id), { status });
      notify(`Order updated to ${status}!`);
    } catch (err) {
      notify(`Failed to update status: ${err.message}`, "error");
    }
  };

  const getAiRecommendation = async () => {
    if (!aiInput.trim()) return;
    setAiLoading(true);
    setAiResult(null);
    try {
      const menuContext = MENU_ITEMS.map(i => `${i.name}: ${i.description}`).join('\n');
      const prompt = `User wants: "${aiInput}". Menu:\n${menuContext}\n\nRecommend 2 dishes. Be short.`;
      const result = await callGemini(prompt);
      setAiResult(result);
    } catch (e) {
      notify("AI assistant currently unavailable.", "error");
    } finally {
      setAiLoading(false);
    }
  };

  const getKitchenBriefing = async () => {
    setAiLoading(true);
    setShowAiModal(true);
    try {
      const orderContext = orders.map(o => `Table ${o.table}: ${o.items.map(i => i.name).join(', ')}`).join('\n');
      const prompt = `Orders:\n${orderContext}\n\nSummarize rush level.`;
      const result = await callGemini(prompt, "You are a Head Chef.");
      setAiResult(result);
    } catch (e) {
      notify("Briefing unavailable.", "error");
    } finally {
      setAiLoading(false);
    }
  };

  // Computed Values
  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const myOrders = useMemo(() => {
    if (userProfile?.role === 'customer') {
      return orders.filter(o => o.userId === user?.uid);
    }
    return [];
  }, [orders, user, userProfile]);

  // =========================================================================
  // RENDER
  // =========================================================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="animate-spin text-orange-500" size={48} />
      </div>
    );
  }

  // Profile Setup Screen
  if (user && !userProfile) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
              <Utensils size={24} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Profile Setup</h2>
          </div>
          <p className="text-slate-400 text-sm mb-6 font-medium">Choose your role to continue.</p>
          <form onSubmit={handleProfileComplete} className="space-y-6">
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
              <button
                type="button"
                onClick={() => setRoleMode('customer')}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${roleMode === 'customer' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRoleMode('staff')}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${roleMode === 'staff' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
              >
                Staff
              </button>
            </div>
            {roleMode === 'staff' ? (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-2 uppercase">Staff Auth ID</label>
                <input
                  type="text"
                  placeholder="e.g. STAFF001"
                  required
                  className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none border focus:ring-2 focus:ring-orange-500 font-mono text-center uppercase"
                  value={staffId}
                  onChange={e => setStaffId(e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 ml-2 uppercase">Table Number</label>
                <input
                  type="number"
                  placeholder="1 to 60"
                  required
                  className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none border focus:ring-2 focus:ring-orange-500 font-bold text-center text-xl"
                  value={tableNumber}
                  onChange={e => setTableNumber(e.target.value)}
                />
              </div>
            )}
            <button type="submit" className="w-full py-4 bg-orange-500 text-white font-black rounded-2xl text-lg shadow-lg uppercase active:scale-95 transition-all">
              Join Session
            </button>
            <button type="button" onClick={handleSignOut} className="w-full py-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
              Cancel & Logout
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Auth Screen
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-500">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-orange-500 p-5 rounded-[2rem] text-white shadow-xl shadow-orange-900/20 mb-4 animate-bounce">
              <Utensils size={36} />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">DINEDIRECT</h2>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">Authorized Table Access</p>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-4 border-2 border-slate-100 rounded-2xl flex items-center justify-center gap-3 font-bold text-slate-700 hover:bg-slate-50 transition-all mb-6 active:scale-95"
          >
            <Chrome size={20} className="text-orange-500" /> Sign In with Google
          </button>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-slate-100 flex-1"></div>
            <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">OR</span>
            <div className="h-px bg-slate-100 flex-1"></div>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${authMode === 'login' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500'}`}
            >
              Log In
            </button>
            <button
              onClick={() => setAuthMode('signup')}
              className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${authMode === 'signup' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-200 transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full px-5 py-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-200 transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button type="submit" className="w-full py-5 bg-orange-500 text-white font-black rounded-2xl shadow-xl shadow-orange-100 uppercase tracking-widest active:scale-95 transition-all">
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* <div className="mt-8 p-4 bg-orange-50 rounded-2xl border-2 border-dashed border-orange-100 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-orange-500 shrink-0" />
              <span className="font-black text-[10px] text-orange-900 uppercase tracking-tight">Google Sign-In Fix (Crucial)</span>
            </div>
            <p className="text-[9px] text-orange-700 leading-tight">
              If the popup closes immediately, you must authorize this specific preview domain in your Firebase Console (Authentication &gt; Settings &gt; Authorized domains):
            </p>
            <div className="flex items-center gap-2">
              <code className="bg-white p-2 rounded-lg flex-1 font-mono text-[9px] text-slate-800 border border-orange-100 truncate">
                {window.location.hostname}
              </code>
              <button
                onClick={copyHostname}
                className="p-2 bg-white text-orange-500 rounded-lg border border-orange-100 hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Copy size={12} />
              </button>
            </div>
          </div> */}
        </div>
      </div>
    );
  }

  // Main App Screen
  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-8">
      {/* PWA Install Banner - Always Visible */}
      {!isInstalled && (
        <div className="sticky top-0 z-[200] bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 md:p-4 shadow-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Download size={22} className="shrink-0" />
            <div>
              <p className="font-black text-sm md:text-base uppercase tracking-tight">Install DineDirect App</p>
              <p className="text-[11px] md:text-xs opacity-90">Use like a native app on your phone</p>
            </div>
          </div>
          <button
            onClick={handleInstallApp}
            className="shrink-0 px-4 py-2 md:px-6 md:py-2.5 bg-white text-blue-600 rounded-lg font-black text-xs md:text-sm hover:bg-blue-50 transition-all active:scale-95"
          >
            Install Now
          </button>
          <button
            onClick={() => setIsInstalled(true)}
            className="shrink-0 p-1.5 text-white hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      )}
      {/* AI Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAiModal(false)}></div>
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl relative overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <BrainCircuit size={24} />
                <h3 className="font-black uppercase">DineAI</h3>
              </div>
              <button onClick={() => setShowAiModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="p-8">
              {aiLoading ? (
                <div className="flex flex-col items-center py-10">
                  <Loader2 className="animate-spin text-indigo-500 mb-3" size={40} />
                  <p className="font-black text-slate-400 text-xs uppercase tracking-widest">Thinking...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-3xl text-slate-700 font-medium whitespace-pre-wrap leading-relaxed">
                    {aiResult || "Ask me anything!"}
                  </div>
                  <button onClick={() => setShowAiModal(false)} className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl uppercase tracking-widest">
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl shadow-2xl animate-in slide-in-from-top duration-300 font-bold border ${notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-slate-900 text-white'}`}>
          {notification.msg}
        </div>
      )}

      {/* PWA Install Banner (Fallback for browsers that don't support beforeinstallprompt) */}
      {!isInstalled && !installPrompt && userProfile?.role === 'customer' && (
        <div className="fixed bottom-0 left-0 right-0 z-[50] bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 shadow-2xl md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1">
              <Download size={20} />
              <div>
                <p className="font-black text-sm uppercase tracking-tight">Install DineDirect</p>
                <p className="text-[10px] opacity-90">Access from home screen</p>
              </div>
            </div>
            <button
              onClick={() => {
                notify("Open Chrome menu (⋮) → Install app or Add to Home Screen", "info");
                setIsInstalled(true);
              }}
              className="px-3 py-1.5 bg-white text-blue-600 rounded-lg font-bold text-xs active:scale-95 transition-all"
            >
              How
            </button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-40 px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-xl text-white shadow-lg">
            <Utensils size={20} />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">DineDirect</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
              {userProfile?.role === 'staff' ? 'Kitchen Station' : `Table ${userProfile?.table}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {userProfile?.role === 'customer' && (
            <>
              {!isInstalled && (
                <button
                  onClick={handleInstallApp}
                  className="flex items-center gap-1 px-3 py-2 bg-white text-blue-600 rounded-full font-black text-xs md:text-sm shadow-2xl border-2 border-blue-600 hover:bg-blue-50 transition-all active:scale-95 animate-bounce z-50"
                  title="Install DineDirect on your device"
                >
                  <Download size={18} />
                  <span>Install</span>
                </button>
              )}
              <button
                onClick={() => setShowOrders(!showOrders)}
                className={`relative p-2.5 rounded-full transition-all ${showOrders ? 'bg-blue-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                <ListTodo size={20} />
                {myOrders.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] h-5 w-5 flex items-center justify-center rounded-full border-2 border-white font-black">
                    {myOrders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setShowCart(true)}
                className="relative p-2.5 bg-orange-50 text-orange-600 rounded-full hover:bg-orange-100 transition-all"
              >
                <ShoppingCart size={20} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] h-5 w-5 flex items-center justify-center rounded-full border-2 border-white font-black">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </button>
            </>
          )}
          {userProfile?.role === 'staff' && (
            <>
              <button
                onClick={() => setStaffView('orders')}
                className={`px-4 py-2 rounded-full font-bold transition-all text-sm ${staffView === 'orders' ? 'bg-blue-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Orders
              </button>
              <button
                onClick={() => setStaffView('stats')}
                className={`px-4 py-2 rounded-full font-bold transition-all text-sm ${staffView === 'stats' ? 'bg-green-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Stats
              </button>
            </>
          )}
          <button onClick={handleSignOut} className="p-2.5 text-slate-300 hover:text-red-500 transition-colors" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {userProfile?.role === 'customer' ? (
          <div className="animate-in slide-in-from-bottom-6 duration-700">
            {/* Orders Section */}
            {showOrders && (
              <div className="mb-10 bg-white border-2 border-blue-100 rounded-[2.5rem] p-8 shadow-xl animate-in zoom-in duration-300">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-blue-900 flex items-center gap-2 uppercase tracking-tighter">
                    <ListTodo size={24} /> Live Status
                  </h3>
                  <button onClick={() => setShowOrders(false)} className="p-2 bg-blue-50 text-blue-500 rounded-full hover:bg-blue-100">
                    <X size={20} />
                  </button>
                </div>
                {myOrders.length === 0 ? (
                  <p className="py-12 text-center text-slate-400 font-bold uppercase tracking-widest text-xs italic">
                    No active orders found for Table {userProfile.table}.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {myOrders.map(o => (
                      <div key={o.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col gap-4 relative overflow-hidden">
                        <div className="flex justify-between items-center">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            o.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                            o.status === 'preparing' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                          }`}>
                            {o.status}
                          </span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            {o.createdAt?.seconds ? new Date(o.createdAt.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Just now'}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {o.items.map((it, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-slate-700 font-bold text-sm uppercase">
                              <span className="text-orange-500">x{it.quantity}</span> {it.name}
                            </div>
                          ))}
                        </div>
                        {o.status === 'served' && (
                          <div className="mt-2 flex items-center gap-2 text-emerald-600 font-black text-xs uppercase tracking-widest">
                            <CheckCircle size={14}/> Deliciously Served!
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Menu Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Discover Menu</h2>
              <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input
                  type="text"
                  placeholder="Find a dish..."
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-3xl border-none shadow-sm outline-none focus:ring-2 focus:ring-orange-500 transition-all font-medium"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar mb-10">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-8 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all uppercase tracking-widest ${selectedCategory === cat ? 'bg-orange-500 text-white shadow-xl' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredMenu.map(item => (
                <div key={item.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-md hover:shadow-2xl transition-all border border-slate-50 flex flex-col group">
                  <div className="relative aspect-square overflow-hidden">
                    <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={item.name} />
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-orange-600 shadow-sm border border-white tracking-tighter">
                      ${item.price}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-xl font-black text-slate-800 mb-2 uppercase leading-tight">{item.name}</h4>
                    <p className="text-xs text-slate-400 mb-6 font-medium flex-1 line-clamp-2 leading-relaxed">{item.description}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-orange-500 transition-all flex items-center justify-center gap-2 active:scale-95 transition-transform uppercase tracking-widest text-xs"
                    >
                      Add to Tray
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            {staffView === 'orders' ? (
              <>
                {/* Kitchen View Header */}
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Orders Hub</h2>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Live Kitchen View</p>
                  </div>
                  <button
                    onClick={getKitchenBriefing}
                    className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl flex items-center gap-2 shadow-lg hover:bg-indigo-700 transition-all uppercase text-xs tracking-widest"
                  >
                    <Sparkles size={18} /> AI Briefing
                  </button>
                </div>

                {/* Orders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {orders.length === 0 ? (
                    <div className="col-span-full py-32 text-center text-slate-300 flex flex-col items-center border-4 border-dashed rounded-[3rem] border-slate-100">
                      <ChefHatIcon size={80} className="mb-4 opacity-10" strokeWidth={1} />
                      <p className="font-black text-2xl uppercase tracking-tighter">Kitchen prepped. No orders active.</p>
                    </div>
                  ) : (
                    orders.map(order => (
                      <div
                        key={order.id}
                        className={`bg-white rounded-[2.5rem] shadow-xl border-l-[10px] flex flex-col overflow-hidden transform transition-all ${
                          order.status === 'pending' ? 'border-amber-500' :
                          order.status === 'preparing' ? 'border-blue-500' : 'border-emerald-500'
                        }`}
                      >
                        <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Destination</span>
                            <span className="bg-slate-900 text-white px-5 py-1.5 rounded-xl text-sm font-black uppercase shadow-lg tracking-tighter">
                              Table {order.table}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Live Status</span>
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                              order.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                              order.status === 'preparing' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="p-8 flex-1">
                          <div className="space-y-4 mb-10">
                            {order.items.map((it, idx) => (
                              <div key={idx} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm group">
                                <span className="font-black text-slate-800 text-lg uppercase leading-none">{it.name}</span>
                                <span className="bg-orange-500 text-white px-3 py-1.5 rounded-lg font-black text-sm shadow-md group-hover:scale-110 transition-transform">
                                  x{it.quantity}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-col gap-3">
                            {order.status === 'pending' && (
                              <button
                                onClick={() => updateStatus(order.id, 'preparing')}
                                className="w-full py-4 bg-amber-500 text-white font-black rounded-2xl shadow-xl hover:bg-amber-600 transition-all uppercase tracking-widest active:scale-95"
                              >
                                Start Cooking
                              </button>
                            )}
                            {order.status === 'preparing' && (
                              <button
                                onClick={() => updateStatus(order.id, 'served')}
                                className="w-full py-4 bg-blue-500 text-white font-black rounded-2xl shadow-xl hover:bg-blue-600 transition-all uppercase tracking-widest active:scale-95"
                              >
                                Mark Served
                              </button>
                            )}
                            <button
                              onClick={async () => {
                                try {
                                  await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'orders', order.id));
                                  notify("Order archived successfully!");
                                } catch (err) {
                                  notify(`Failed to archive: ${err.message}`, "error");
                                }
                              }}
                              className="text-[10px] text-slate-300 font-bold w-full uppercase tracking-widest hover:text-red-500 mt-2 transition-colors"
                            >
                              Archive Record
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            ) : (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-10">Kitchen Statistics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Total Orders</p>
                    <p className="text-4xl font-black text-orange-600">{orders.length}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Pending</p>
                    <p className="text-4xl font-black text-amber-600">{orders.filter(o => o.status === 'pending').length}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Preparing</p>
                    <p className="text-4xl font-black text-blue-600">{orders.filter(o => o.status === 'preparing').length}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Served</p>
                    <p className="text-4xl font-black text-emerald-600">{orders.filter(o => o.status === 'served').length}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setShowCart(false)}></div>
          <div className="relative w-full md:w-md bg-white h-screen md:rounded-l-[3.5rem] shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
            <div className="p-10 border-b flex justify-between items-center">
              <div>
                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Your Tray</h3>
                <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">Table {userProfile?.table || 'N/A'}</p>
              </div>
              <button onClick={() => setShowCart(false)} className="p-3 bg-slate-50 text-slate-400 rounded-full hover:bg-slate-100 transition-all">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-200">
                  <ShoppingCart size={80} strokeWidth={1} className="mb-4" />
                  <p className="text-xl font-black uppercase tracking-tighter italic">Tray is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex items-center gap-6 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 transform hover:translate-x-2 transition-transform">
                    <div className="flex-1 font-bold">
                      <p className="text-slate-800 text-lg uppercase leading-tight">{item.name}</p>
                      <p className="text-orange-500 tracking-tighter font-black">${item.price}</p>
                    </div>
                    <div className="flex gap-4 bg-white px-4 py-2 rounded-2xl shadow-sm items-center border border-slate-100">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-slate-400 hover:text-orange-500 transition-colors">
                        <Minus size={16} />
                      </button>
                      <span className="font-black text-xl min-w-[1.5rem] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-slate-400 hover:text-orange-500 transition-colors">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-10 bg-slate-50 border-t rounded-tl-[3.5rem] flex flex-col gap-6 shadow-inner">
              <div className="flex justify-between items-end font-black">
                <div className="flex flex-col">
                  <span className="text-slate-400 uppercase text-[10px] tracking-widest leading-none mb-1">Total Bill</span>
                  <span className="text-4xl text-orange-600 tracking-tighter leading-none">
                    ${(cart.reduce((s, i) => s + (i.price * i.quantity), 0) * 1.08).toFixed(2)}
                  </span>
                </div>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-50 mb-1">Incl. 8% Srv Tax</span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={placeOrder}
                className="w-full py-6 bg-orange-500 text-white font-black text-xl rounded-[2rem] shadow-2xl shadow-orange-100 active:scale-95 transition-all uppercase tracking-widest disabled:opacity-50 disabled:grayscale"
              >
                Fire to Kitchen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
