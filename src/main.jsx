import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, ShoppingBag, Home, Grid3X3, ClipboardList, UserRound, Bell, MapPin,
  ChevronRight, Plus, Minus, Star, ArrowLeft, Heart, SlidersHorizontal, Clock,
  CheckCircle2, Package, Truck, Wallet, CreditCard, LayoutDashboard, Boxes,
  ChartNoAxesCombined, Settings, Menu, X, Pencil, Trash2, Eye, AlertTriangle,
  TrendingUp, IndianRupee, LogOut, Phone, Filter, ShoppingBasket,
  Sparkles, ArrowUpRight, CircleHelp, Store, BadgePercent, Download,
  ArrowRight, ShieldCheck, Smartphone, Share
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import './style.css';

const initialProducts = [
  { id: 1, name: 'Amul Taaza Milk', category: 'Dairy & Bakery', weight: '500 ml', price: 30, mrp: 32, stock: 32, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop', tag: 'Daily essential', rating: 4.8 },
  { id: 2, name: 'Aashirvaad Atta', category: 'Atta & Flour', weight: '5 kg', price: 260, mrp: 285, stock: 18, image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500&auto=format&fit=crop', tag: 'Bestseller', rating: 4.7 },
  { id: 3, name: 'Fortune Sunflower Oil', category: 'Oil & Ghee', weight: '1 L', price: 145, mrp: 165, stock: 3, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop', tag: '12% OFF', rating: 4.6 },
  { id: 4, name: 'Tata Salt', category: 'Rice, Dal & Staples', weight: '1 kg', price: 28, mrp: 30, stock: 50, image: '/products/salt.jpg', tag: 'Everyday value', rating: 4.8 },
  { id: 5, name: 'Fresh Red Apples', category: 'Fruits & Vegetables', weight: '500 g', price: 90, mrp: 110, stock: 24, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop', tag: 'Fresh pick', rating: 4.5 },
  { id: 6, name: 'Farm Fresh Bananas', category: 'Fruits & Vegetables', weight: '6 pcs', price: 40, mrp: 45, stock: 40, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop', tag: 'Fresh today', rating: 4.7 },
  { id: 7, name: 'Amul Butter', category: 'Dairy & Bakery', weight: '100 g', price: 58, mrp: 60, stock: 20, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop', tag: 'Popular', rating: 4.8 },
  { id: 8, name: 'Parle-G Biscuits', category: 'Snacks & Beverages', weight: '250 g', price: 30, mrp: 35, stock: 60, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format&fit=crop', tag: 'Classic', rating: 4.9 },
  { id: 9, name: 'Kurkure Masala Munch', category: 'Snacks & Beverages', weight: '75 g', price: 20, mrp: 20, stock: 45, image: '/products/masala-snacks.jpg', tag: 'Snack time', rating: 4.4 },
  { id: 10, name: 'India Gate Basmati Rice', category: 'Rice, Dal & Staples', weight: '1 kg', price: 125, mrp: 145, stock: 16, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop', tag: 'Premium', rating: 4.7 },
  { id: 11, name: 'Red Label Tea', category: 'Tea, Coffee & Drinks', weight: '250 g', price: 145, mrp: 155, stock: 12, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop', tag: 'Tea time', rating: 4.8 },
  { id: 12, name: 'Dove Bathing Bar', category: 'Personal & Home Care', weight: '100 g', price: 55, mrp: 65, stock: 8, image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500&auto=format&fit=crop', tag: 'Care', rating: 4.6 },
  { id: 13, name: 'Fresh Red Tomatoes', category: 'Fruits & Vegetables', weight: '1 kg', price: 35, mrp: 45, stock: 34, image: '/products/tomatoes.jpg', tag: 'Farm fresh', rating: 4.6 },
  { id: 14, name: 'Nashik Red Onions', category: 'Fruits & Vegetables', weight: '1 kg', price: 42, mrp: 50, stock: 48, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&auto=format&fit=crop', tag: 'Kitchen staple', rating: 4.7 },
  { id: 15, name: 'Fresh Spinach (Palak)', category: 'Fruits & Vegetables', weight: '250 g', price: 25, mrp: 30, stock: 19, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop', tag: 'Leafy green', rating: 4.5 },
  { id: 16, name: 'Fresh Malai Paneer', category: 'Dairy & Bakery', weight: '200 g', price: 88, mrp: 95, stock: 15, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop', tag: 'Protein rich', rating: 4.8 },
  { id: 17, name: 'Whole Wheat Brown Bread', category: 'Dairy & Bakery', weight: '400 g', price: 45, mrp: 50, stock: 22, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop', tag: 'Freshly baked', rating: 4.6 },
  { id: 18, name: 'Classic Salted Potato Chips', category: 'Snacks & Beverages', weight: '90 g', price: 30, mrp: 35, stock: 36, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop', tag: 'Crispy', rating: 4.5 },
  { id: 19, name: 'Nescafe Classic Coffee', category: 'Tea, Coffee & Drinks', weight: '100 g', price: 310, mrp: 340, stock: 14, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop', tag: 'Rich aroma', rating: 4.8 },
  { id: 20, name: 'Mixed Fruit Juice', category: 'Tea, Coffee & Drinks', weight: '1 L', price: 110, mrp: 125, stock: 20, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&auto=format&fit=crop', tag: '12% OFF', rating: 4.6 },
  { id: 21, name: 'Unpolished Toor Dal', category: 'Rice, Dal & Staples', weight: '1 kg', price: 158, mrp: 175, stock: 26, image: '/products/toor-dal.jpg', tag: 'High protein', rating: 4.7 },
  { id: 22, name: 'Fortune Chana Besan', category: 'Atta & Flour', weight: '500 g', price: 56, mrp: 65, stock: 28, image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500&auto=format&fit=crop', tag: 'Pure chana', rating: 4.6 },
  { id: 23, name: 'Amul Pure Desi Ghee', category: 'Oil & Ghee', weight: '500 ml', price: 315, mrp: 340, stock: 11, image: '/products/desi-ghee.jpg', tag: 'Pure cow ghee', rating: 4.9 },
  { id: 24, name: 'Everest Garam Masala', category: 'Spices & Masalas', weight: '100 g', price: 82, mrp: 90, stock: 25, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&auto=format&fit=crop', tag: 'Aromatic', rating: 4.8 },
  { id: 25, name: 'Pure Turmeric Powder (Haldi)', category: 'Spices & Masalas', weight: '200 g', price: 64, mrp: 75, stock: 30, image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=500&auto=format&fit=crop', tag: '15% OFF', rating: 4.7 },
  { id: 26, name: 'California Almonds (Badam)', category: 'Dry Fruits & Nuts', weight: '250 g', price: 225, mrp: 260, stock: 18, image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop', tag: '13% OFF', rating: 4.8 },
  { id: 27, name: 'Whole Cashew Nuts (Kaju)', category: 'Dry Fruits & Nuts', weight: '250 g', price: 245, mrp: 280, stock: 12, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop', tag: 'W320 grade', rating: 4.9 },
  { id: 28, name: 'Quaker Rolled Oats', category: 'Breakfast & Cereals', weight: '1 kg', price: 175, mrp: 199, stock: 21, image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=500&auto=format&fit=crop', tag: 'Healthy start', rating: 4.7 },
  { id: 29, name: 'Pure Forest Honey', category: 'Breakfast & Cereals', weight: '500 g', price: 210, mrp: 245, stock: 14, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop', tag: '14% OFF', rating: 4.8 },
  { id: 30, name: 'Herbal Toothpaste Value Pack', category: 'Personal & Home Care', weight: '200 g', price: 112, mrp: 125, stock: 27, image: 'https://images.unsplash.com/photo-1610216690558-4aee861f4ab3?w=500&auto=format&fit=crop', tag: 'Family pack', rating: 4.6 },
  { id: 31, name: 'Lemon Dishwash Gel', category: 'Cleaning & Household', weight: '500 ml', price: 105, mrp: 120, stock: 19, image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=500&auto=format&fit=crop', tag: 'Sparkle clean', rating: 4.7 },
  { id: 32, name: 'Detergent Washing Powder', category: 'Cleaning & Household', weight: '1 kg', price: 138, mrp: 155, stock: 6, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500&auto=format&fit=crop', tag: 'Low stock', rating: 4.6 },
  { id: 33, name: 'Fresh Farm Potatoes', category: 'Fruits & Vegetables', weight: '1 kg', price: 32, mrp: 40, stock: 55, image: '/products/potatoes.jpg', tag: 'Daily staple', rating: 4.7 },
  { id: 34, name: 'Alphonso Mangoes', category: 'Fruits & Vegetables', weight: '1 kg', price: 180, mrp: 220, stock: 16, image: 'https://images.unsplash.com/photo-1501746877-14782df58970?w=500&auto=format&fit=crop', tag: 'Sweet pick', rating: 4.9 },
  { id: 35, name: 'Brown Farm Eggs', category: 'Dairy & Bakery', weight: '12 pcs', price: 96, mrp: 110, stock: 28, image: '/products/farm-eggs.jpg', tag: 'Protein pack', rating: 4.8 },
  { id: 36, name: 'Fresh Malai Curd (Dahi)', category: 'Dairy & Bakery', weight: '400 g', price: 44, mrp: 50, stock: 24, image: '/products/curd-yogurt.jpg', tag: 'Thick & creamy', rating: 4.7 },
  { id: 37, name: 'Rich Dark Chocolate Bar', category: 'Snacks & Beverages', weight: '100 g', price: 115, mrp: 130, stock: 22, image: '/products/dark-chocolate.jpg', tag: 'Sweet treat', rating: 4.8 },
  { id: 38, name: 'Roasted Salted Pistachios', category: 'Dry Fruits & Nuts', weight: '200 g', price: 255, mrp: 290, stock: 14, image: '/products/pistachios.jpg', tag: 'Crunchy', rating: 4.8 },
  { id: 39, name: 'Herbal Nourishing Shampoo', category: 'Personal & Home Care', weight: '340 ml', price: 185, mrp: 215, stock: 17, image: 'https://images.unsplash.com/photo-1754272465517-40a81b4b9f13?w=500&auto=format&fit=crop', tag: '14% OFF', rating: 4.6 },
  { id: 40, name: 'India Gate Mogra Basmati', category: 'Rice, Dal & Staples', weight: '5 kg', price: 465, mrp: 520, stock: 13, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop', tag: 'Value bag', rating: 4.8 },
];

const cats = [
  ['Fruits & Vegetables', '🥑'],
  ['Dairy & Bakery', '🥛'],
  ['Snacks & Beverages', '🍪'],
  ['Tea, Coffee & Drinks', '☕'],
  ['Rice, Dal & Staples', '🌾'],
  ['Atta & Flour', '🥖'],
  ['Oil & Ghee', '🫒'],
  ['Spices & Masalas', '🌶️'],
  ['Dry Fruits & Nuts', '🥜'],
  ['Breakfast & Cereals', '🥣'],
  ['Personal & Home Care', '🧴'],
  ['Cleaning & Household', '🧹'],
];

const DEMO_ACCOUNTS = [
  {
    id: 'customer',
    role: 'customer',
    name: 'Sai',
    label: 'Customer Account',
    phone: '9876543210',
    formattedPhone: '+91 98765 43210',
    subtitle: 'Shop groceries, cart & orders',
  },
  {
    id: 'admin',
    role: 'admin',
    name: 'Rajendra Owner',
    label: 'Admin Account',
    phone: '9999900000',
    formattedPhone: '+91 99999 00000',
    subtitle: 'Manage orders, stock & sales',
  },
];

const money = (n) => '₹' + Number(n).toLocaleString('en-IN');
const formatPhone = (digits) => {
  const clean = String(digits || '').replace(/\D/g, '').slice(-10);
  if (clean.length !== 10) return '+91 ' + clean;
  return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
};

const read = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
};

function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator?.standalone === true
    );
  });

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return 'manual';
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice?.outcome === 'accepted') {
      setDeferredPrompt(null);
      return 'accepted';
    }
    return 'dismissed';
  };

  return { canPrompt: Boolean(deferredPrompt), isInstalled, promptInstall };
}

const CATALOG_VERSION = 'v3';
const onImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = '/icons/icon-192.png';
};

const loadProducts = () => {
  const saved = read('rt_products', null);
  const ver = localStorage.getItem('rt_catalog_ver');
  if (!Array.isArray(saved) || !saved.length) {
    localStorage.setItem('rt_catalog_ver', CATALOG_VERSION);
    return initialProducts;
  }
  const byId = new Map(initialProducts.map((p) => [p.id, p]));
  const updated = saved.map((p) => {
    const base = byId.get(p.id);
    if (!base) return p;
    return ver !== CATALOG_VERSION ? { ...p, image: base.image, category: base.category } : p;
  });
  const savedIds = new Set(updated.map((p) => p.id));
  const missing = initialProducts.filter((p) => !savedIds.has(p.id));
  if (ver !== CATALOG_VERSION) localStorage.setItem('rt_catalog_ver', CATALOG_VERSION);
  return [...updated, ...missing];
};

function App() {
  const [user, setUser] = useState(() => read('rt_user', null));
  const [mode, setMode] = useState(() => read('rt_user', null)?.role || 'customer');
  const [page, setPage] = useState(() => (read('rt_user', null)?.role === 'admin' ? 'dashboard' : 'home'));
  const [products, setProducts] = useState(loadProducts);
  const [cart, setCart] = useState(() => read('rt_cart', {}));
  const [orders, setOrders] = useState(() =>
    read('rt_orders', [
      {
        id: 'RT202612001',
        customer: 'Priya Sharma',
        items: [
          { ...initialProducts[0], qty: 2 },
          { ...initialProducts[7], qty: 1 },
        ],
        total: 90,
        payment: 'COD',
        status: 'Preparing',
        date: 'Today, 10:45 AM',
        address: 'Vijay Nagar, Solapur',
      },
    ])
  );
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [payment, setPayment] = useState('COD');
  const [toast, setToast] = useState('');
  const [modal, setModal] = useState('');
  const [editing, setEditing] = useState(null);
  const [orderTab, setOrderTab] = useState('All');
  const pwa = usePWAInstall();

  useEffect(() => localStorage.setItem('rt_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('rt_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('rt_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => {
    if (user) localStorage.setItem('rt_user', JSON.stringify(user));
    else localStorage.removeItem('rt_user');
  }, [user]);

  const notify = (t) => {
    setToast(t);
    setTimeout(() => setToast(''), 2600);
  };

  const handleInstallClick = async () => {
    if (pwa.isInstalled) {
      notify('Rajendra Traders app is already installed');
      return;
    }
    const result = await pwa.promptInstall();
    if (result === 'accepted') {
      notify('Installing Rajendra Traders app...');
    } else if (result === 'manual') {
      setModal('install');
    }
  };

  const loginUser = (account) => {
    setUser(account);
    setMode(account.role);
    setPage(account.role === 'admin' ? 'dashboard' : 'home');
    setSelected(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notify(`Signed in as ${account.name} (${account.role === 'admin' ? 'Admin' : 'Customer'})`);
  };

  const logoutUser = () => {
    setUser(null);
    setModal('');
    setSelected(null);
    notify('Signed out successfully');
  };

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === Number(id)), qty }))
    .filter((x) => x.id);
  const count = cartItems.reduce((s, p) => s + p.qty, 0);
  const subtotal = cartItems.reduce((s, p) => s + p.price * p.qty, 0);
  const delivery = subtotal >= 299 || subtotal === 0 ? 0 : 25;
  const total = subtotal + delivery;

  const add = (p) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    notify(`${p.name} added to basket`);
  };

  const change = (id, d) =>
    setCart((c) => {
      const n = { ...c, [id]: (c[id] || 0) + d };
      if (n[id] <= 0) delete n[id];
      return n;
    });

  const go = (p) => {
    setPage(p);
    if (p !== 'detail') setSelected(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProduct = (p) => {
    setSelected(p);
    go('detail');
  };

  const filtered = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  );

  const placeOrder = () => {
    if (!cartItems.length) return;
    const o = {
      id: 'RT' + Date.now().toString().slice(-9),
      customer: user?.name || 'Sai',
      items: cartItems,
      total,
      payment,
      date: 'Just now',
      status: 'Order Placed',
      address: 'Home, Solapur',
    };
    setOrders((v) => [o, ...v]);
    setCart({});
    setModal('');
    go('success');
  };

  const updateStatus = (id, status) => {
    setOrders((v) => v.map((o) => (o.id === id ? { ...o, status } : o)));
    notify('Order status updated');
  };

  const addProduct = () => {
    if (!editing?.name || !editing?.price) {
      notify('Enter product name and price');
      return;
    }
    if (editing.id) {
      setProducts((v) =>
        v.map((p) =>
          p.id === editing.id
            ? { ...p, ...editing, price: +editing.price, stock: +editing.stock }
            : p
        )
      );
    } else {
      setProducts((v) => [
        {
          ...editing,
          id: Date.now(),
          price: +editing.price,
          stock: +editing.stock || 0,
          mrp: +editing.mrp || +editing.price,
          image: editing.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500',
        },
        ...v,
      ]);
    }
    setModal('');
    setEditing(null);
    notify('Product saved successfully');
  };

  const navCustomer = [
    ['home', 'Home', Home],
    ['categories', 'Categories', Grid3X3],
    ['cart', 'Basket', ShoppingBag],
    ['orders', 'Orders', ClipboardList],
    ['profile', 'Profile', UserRound],
  ];

  const navAdmin = [
    ['dashboard', 'Overview', LayoutDashboard],
    ['orders', 'Orders', ClipboardList],
    ['products', 'Products', Package],
    ['inventory', 'Inventory', Boxes],
    ['more', 'More', Menu],
  ];

  const displayName = user?.name || 'Sai';
  const displayInitial = displayName.charAt(0).toUpperCase();
  const displayPhone = user?.formattedPhone || '+91 98765 43210';

  if (!user) {
    return (
      <>
        <LoginPage
          onLogin={loginUser}
          onInstall={handleInstallClick}
          isInstalled={pwa.isInstalled}
          onInfo={(msg) => notify(msg)}
        />
        {toast && (
          <div className="toast">
            <CheckCircle2 size={17} />
            {toast}
          </div>
        )}
        {modal === 'install' && <InstallGuideModal close={() => setModal('')} />}
      </>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => go(mode === 'customer' ? 'home' : 'dashboard')}>
          <span className="brand-mark">
            <ShoppingBasket size={23} />
          </span>
          <span>
            <b>
              Rajendra <em>Traders</em>
            </b>
            <small>{mode === 'customer' ? 'Your daily needs, just a tap away' : 'STORE MANAGEMENT'}</small>
          </span>
        </button>
        <div className="top-actions">
          <button className="location-pill" onClick={() => notify('Delivery location: Solapur')}>
            <MapPin size={16} />
            <span>
              <small>Delivering to</small>
              <b>Solapur, Maharashtra</b>
            </span>
            <ChevronRight size={15} />
          </button>
          {!pwa.isInstalled && (
            <button className="install-pill" onClick={handleInstallClick} title="Download Rajendra Traders App">
              <Download size={15} />
              <span>Install App</span>
            </button>
          )}
          <button className="icon-btn notification" onClick={() => go('orders')}>
            <Bell size={19} />
            {orders.length > 0 && <i />}
          </button>
          {user.role === 'admin' && (
            <button
              className="mode-switch"
              onClick={() => {
                const next = mode === 'customer' ? 'admin' : 'customer';
                setMode(next);
                go(next === 'admin' ? 'dashboard' : 'home');
              }}
            >
              <Store size={16} />
              {mode === 'customer' ? 'Admin Panel' : 'Customer App'}
            </button>
          )}
          <button className="logout-pill" onClick={logoutUser} title="Sign out / Switch account">
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="side-label">{mode === 'customer' ? 'SHOP' : 'WORKSPACE'}</div>
          {(mode === 'customer' ? navCustomer : navAdmin).map(([id, label, Icon]) => (
            <button key={id} className={`side-link ${page === id ? 'active' : ''}`} onClick={() => go(id)}>
              <Icon size={19} />
              {label}
              {id === 'cart' && count > 0 && <span className="nav-count">{count}</span>}
            </button>
          ))}
          <div className="side-bottom">
            {!pwa.isInstalled && (
              <button className="install-side" onClick={handleInstallClick}>
                <Download size={16} /> Download App (PWA)
              </button>
            )}
            <div className="help-card">
              <div className="help-icon">
                <CircleHelp size={19} />
              </div>
              <b>Need any help?</b>
              <p>We&apos;re always happy to help you.</p>
              <button onClick={() => notify('Store support: +91 98765 43210')}>
                Contact store <ArrowUpRight size={14} />
              </button>
            </div>
            {user.role === 'admin' && (
              <button
                className="switch-side"
                onClick={() => {
                  const next = mode === 'customer' ? 'admin' : 'customer';
                  setMode(next);
                  go(next === 'admin' ? 'dashboard' : 'home');
                }}
              >
                <Store size={17} />
                {mode === 'customer' ? 'Open Admin Panel' : 'Open Customer App'}
              </button>
            )}
            <button className="logout-side" onClick={logoutUser}>
              <LogOut size={16} /> Switch / Logout
            </button>
          </div>
        </aside>

        <main className="main-content">
          {mode === 'customer' ? (
            <>
              {page === 'home' && (
                <>
                  <section className="welcome-row">
                    <div>
                      <div className="eyebrow">
                        <Sparkles size={14} /> FRESHNESS AT YOUR DOORSTEP
                      </div>
                      <h1>
                        Good afternoon, {displayName} <span>👋</span>
                      </h1>
                      <p>What are we shopping for today?</p>
                    </div>
                    <div className="avatar">{displayInitial}</div>
                  </section>
                  <div className="searchbar">
                    <Search size={19} />
                    <input
                      placeholder="Search for milk, atta, snacks..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && go('categories')}
                    />
                    <button onClick={() => go('categories')}>
                      <SlidersHorizontal size={18} />
                    </button>
                  </div>
                  <section className="hero-banner">
                    <div className="hero-copy">
                      <span className="hero-tag">YOUR NEIGHBOURHOOD STORE</span>
                      <h2>
                        Good food.
                        <br />
                        <i>Good mood.</i>
                      </h2>
                      <p>Everyday essentials at prices you&apos;ll love.</p>
                      <button onClick={() => go('categories')}>
                        Explore groceries <ArrowUpRight size={16} />
                      </button>
                      <div className="hero-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                    <div className="hero-art">
                      <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop" alt="Fresh groceries" />
                    </div>
                    <div className="hero-sticker">
                      FRESH
                      <br />
                      <b>&amp; LOCAL</b> ✳
                    </div>
                  </section>
                  <section className="benefits">
                    <div>
                      <span>🚚</span>
                      <p>
                        <b>Quick delivery</b>
                        <small>At your doorstep</small>
                      </p>
                    </div>
                    <div>
                      <span>🥬</span>
                      <p>
                        <b>Fresh products</b>
                        <small>Handpicked daily</small>
                      </p>
                    </div>
                    <div>
                      <span>💚</span>
                      <p>
                        <b>Best prices</b>
                        <small>Everyday savings</small>
                      </p>
                    </div>
                  </section>
                  <section className="section">
                    <div className="section-heading">
                      <div>
                        <span className="eyebrow">EXPLORE THE STORE</span>
                        <h2>Shop by category</h2>
                      </div>
                      <button className="text-link" onClick={() => go('categories')}>
                        See all <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="category-grid">
                      {cats.map(([name, emoji], i) => (
                        <button
                          className="category-tile"
                          key={name}
                          onClick={() => {
                            setCategory(name);
                            go('categories');
                          }}
                        >
                          <span className={`cat-emoji cat-${i % 8}`}>{emoji}</span>
                          <b>{name}</b>
                          <small>{products.filter((p) => p.category === name).length || 'Explore'} items</small>
                        </button>
                      ))}
                    </div>
                  </section>
                  <section className="section">
                    <div className="section-heading">
                      <div>
                        <span className="eyebrow">HANDPICKED FOR YOU</span>
                        <h2>
                          Popular picks <span>✨</span>
                        </h2>
                        <p>Customer favourites, all in one place.</p>
                      </div>
                      <button className="text-link" onClick={() => go('categories')}>
                        View all <ChevronRight size={16} />
                      </button>
                    </div>
                    <ProductGrid
                      products={products.slice(0, 12)}
                      cart={cart}
                      add={add}
                      change={change}
                      open={openProduct}
                    />
                  </section>
                  <section className="mini-promo">
                    <div>
                      <BadgePercent size={24} />
                      <div>
                        <b>A little treat for your basket</b>
                        <p>Get free delivery on orders above ₹299.</p>
                      </div>
                    </div>
                    <button onClick={() => go('categories')}>
                      Start shopping <ArrowUpRight size={16} />
                    </button>
                  </section>
                </>
              )}

              {page === 'categories' && (
                <>
                  <PageTitle
                    eyebrow="FIND YOUR FAVOURITES"
                    title="All groceries"
                    desc="Everything your home needs, in one happy place."
                  />
                  <div className="searchbar">
                    <Search size={19} />
                    <input
                      placeholder="Search products or categories..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="filter-chips">
                    <button className={category === 'All' ? 'selected' : ''} onClick={() => setCategory('All')}>
                      All products
                    </button>
                    {cats.map(([n]) => (
                      <button key={n} className={category === n ? 'selected' : ''} onClick={() => setCategory(n)}>
                        {n}
                      </button>
                    ))}
                  </div>
                  <ProductGrid
                    products={filtered}
                    cart={cart}
                    add={add}
                    change={change}
                    open={openProduct}
                  />
                </>
              )}

              {page === 'detail' && selected && (
                <>
                  <button className="back-link" onClick={() => go('categories')}>
                    <ArrowLeft size={17} /> Back to products
                  </button>
                  <div className="detail-layout">
                    <div className="detail-image">
                      <img src={selected.image} alt={selected.name} onError={onImgError} />
                      <span className="image-tag">{selected.tag}</span>
                    </div>
                    <div className="detail-info">
                      <span className="eyebrow">{selected.category}</span>
                      <h1>{selected.name}</h1>
                      <div className="rating">
                        <Star size={15} fill="currentColor" /> {selected.rating}{' '}
                        <span>· 120+ happy customers</span>
                      </div>
                      <div className="detail-price">
                        {money(selected.price)} <del>{money(selected.mrp)}</del>
                        <span>{Math.max(0, Math.round((1 - selected.price / selected.mrp) * 100))}% OFF</span>
                      </div>
                      <p className="muted">{selected.weight} · Inclusive of all taxes</p>
                      <div className="stock-line">
                        <CheckCircle2 size={16} />{' '}
                        {selected.stock > 0 ? 'In stock and ready to go' : 'Currently unavailable'}
                      </div>
                      <p className="detail-desc">
                        Everyday quality, carefully selected for your home. Add this essential to your basket
                        and enjoy convenient shopping with Rajendra Traders.
                      </p>
                      <div className="detail-actions">
                        {cart[selected.id] ? (
                          <Qty qty={cart[selected.id]} change={(d) => change(selected.id, d)} />
                        ) : (
                          <button className="primary-btn" onClick={() => add(selected)}>
                            <ShoppingBag size={18} /> Add to basket
                          </button>
                        )}
                        <button className="round-btn" onClick={() => notify('Added to your wishlist')}>
                          <Heart size={19} />
                        </button>
                      </div>
                      <div className="delivery-note">
                        <Truck size={19} />
                        <span>
                          <b>Quick local delivery</b>
                          <small>Delivery options available in Solapur.</small>
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {page === 'cart' && (
                <>
                  <PageTitle
                    eyebrow="YOUR SHOPPING BAG"
                    title="My basket"
                    desc={`${count} items selected for your home.`}
                  />
                  {cartItems.length ? (
                    <div className="cart-layout">
                      <div className="cart-list">
                        {cartItems.map((p) => (
                          <div className="cart-row" key={p.id}>
                            <img src={p.image} alt={p.name} />
                            <div className="cart-product">
                              <b>{p.name}</b>
                              <small>{p.weight}</small>
                              <strong>{money(p.price)}</strong>
                            </div>
                            <Qty qty={p.qty} change={(d) => change(p.id, d)} />
                            <button
                              className="remove-btn"
                              onClick={() =>
                                setCart((c) => {
                                  const n = { ...c };
                                  delete n[p.id];
                                  return n;
                                })
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                        <button className="continue-link" onClick={() => go('categories')}>
                          <Plus size={16} /> Add more items
                        </button>
                      </div>
                      <OrderSummary
                        subtotal={subtotal}
                        delivery={delivery}
                        total={total}
                        action={() => go('checkout')}
                        label="Proceed to checkout"
                      />
                    </div>
                  ) : (
                    <Empty
                      icon={ShoppingBag}
                      title="Your basket is feeling light"
                      desc="Add your everyday favourites and they'll show up here."
                      action="Explore groceries"
                      onClick={() => go('categories')}
                    />
                  )}
                </>
              )}

              {page === 'checkout' && (
                <>
                  <PageTitle
                    eyebrow="ALMOST THERE"
                    title="Checkout"
                    desc="A few details and your groceries are on their way."
                  />
                  {cartItems.length ? (
                    <div className="checkout-layout">
                      <div className="checkout-main">
                        <div className="panel">
                          <PanelTitle n="01" title="Delivery address" />
                          <div className="address-card">
                            <div className="address-icon">
                              <MapPin />
                            </div>
                            <div>
                              <b>Home</b>
                              <p>{displayName} · Vijay Nagar, Solapur, Maharashtra</p>
                              <small>{displayPhone}</small>
                            </div>
                            <button onClick={() => notify('Address editor can be connected to backend')}>
                              Change
                            </button>
                          </div>
                        </div>
                        <div className="panel">
                          <PanelTitle n="02" title="Payment method" />
                          <div className="payment-options">
                            <button
                              className={payment === 'COD' ? 'chosen' : ''}
                              onClick={() => setPayment('COD')}
                            >
                              <span className="pay-icon">
                                <Wallet />
                              </span>
                              <span>
                                <b>Cash on Delivery</b>
                                <small>Pay when your order arrives</small>
                              </span>
                              <i>{payment === 'COD' && <CheckCircle2 size={18} />}</i>
                            </button>
                            <button
                              className={payment === 'Online' ? 'chosen' : ''}
                              onClick={() => setPayment('Online')}
                            >
                              <span className="pay-icon">
                                <CreditCard />
                              </span>
                              <span>
                                <b>Pay online</b>
                                <small>UPI, cards, net banking · Razorpay demo</small>
                              </span>
                              <i>{payment === 'Online' && <CheckCircle2 size={18} />}</i>
                            </button>
                          </div>
                        </div>
                        <div className="panel">
                          <PanelTitle n="03" title="Your items" />
                          {cartItems.map((p) => (
                            <div className="checkout-item" key={p.id}>
                              <img src={p.image} alt={p.name} />
                              <span>
                                <b>{p.name}</b>
                                <small>
                                  {p.qty} × {p.weight}
                                </small>
                              </span>
                              <strong>{money(p.price * p.qty)}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="summary-card">
                        <h3>Bill details</h3>
                        <OrderSummary
                          subtotal={subtotal}
                          delivery={delivery}
                          total={total}
                          action={() => (payment === 'Online' ? setModal('payment') : placeOrder())}
                          label={
                            payment === 'Online' ? 'Pay ' + money(total) : 'Place order · ' + money(total)
                          }
                        />
                        <p className="secure-note">
                          <CheckCircle2 size={14} /> Safe and secure checkout
                        </p>
                      </div>
                    </div>
                  ) : (
                    <Empty
                      icon={ShoppingBag}
                      title="Nothing to checkout"
                      desc="Your basket is empty."
                      action="Browse groceries"
                      onClick={() => go('categories')}
                    />
                  )}
                </>
              )}

              {page === 'success' && (
                <div className="success-page">
                  <div className="success-mark">
                    <CheckCircle2 size={54} />
                  </div>
                  <span className="eyebrow">ORDER CONFIRMED</span>
                  <h1>
                    Your goodies are on
                    <br />
                    their way! 🎉
                  </h1>
                  <p>Thanks for choosing your neighbourhood store. We&apos;re getting your order ready.</p>
                  <div className="success-order">
                    <small>ORDER NUMBER</small>
                    <b>{orders[0]?.id}</b>
                    <div>
                      <span>Payment</span>
                      <strong>
                        {orders[0]?.payment === 'COD' ? 'Cash on Delivery' : 'Online payment (demo)'}
                      </strong>
                    </div>
                    <div>
                      <span>Order total</span>
                      <strong>{money(orders[0]?.total || 0)}</strong>
                    </div>
                  </div>
                  <button className="primary-btn wide" onClick={() => go('orders')}>
                    Track my order <ArrowUpRight size={17} />
                  </button>
                  <button className="continue-link centered" onClick={() => go('home')}>
                    Continue shopping
                  </button>
                </div>
              )}

              {page === 'orders' && (
                <>
                  <PageTitle
                    eyebrow="YOUR PURCHASES"
                    title="My orders"
                    desc="All your grocery runs, in one place."
                  />
                  {orders.length ? (
                    <div className="orders-list">
                      {orders.map((o) => (
                        <OrderCard key={o.id} order={o} admin={false} onStatus={updateStatus} />
                      ))}
                    </div>
                  ) : (
                    <Empty
                      icon={ClipboardList}
                      title="No orders yet"
                      desc="Your next favourite order is just around the corner."
                      action="Start shopping"
                      onClick={() => go('categories')}
                    />
                  )}
                </>
              )}

              {page === 'profile' && (
                <>
                  <PageTitle
                    eyebrow="YOUR ACCOUNT"
                    title={`Hello, ${displayName}!`}
                    desc="Your details and preferences."
                  />
                  <div className="profile-card">
                    <div className="profile-avatar">{displayInitial}</div>
                    <div style={{ flex: 1 }}>
                      <h2>{displayName}</h2>
                      <p>{displayPhone}</p>
                      <span>{user.role === 'admin' ? 'Store Owner (Customer Preview)' : 'Valued customer'}</span>
                    </div>
                    <button className="outline-btn" onClick={logoutUser}>
                      <LogOut size={15} /> Switch Account
                    </button>
                  </div>
                  <div className="settings-list">
                    {user.role === 'admin' && (
                      <button
                        onClick={() => {
                          setMode('admin');
                          go('dashboard');
                        }}
                      >
                        <span className="setting-icon">
                          <Store />
                        </span>
                        <span>
                          <b>Open Admin Panel</b>
                          <small>Return to store management dashboard</small>
                        </span>
                        <ChevronRight />
                      </button>
                    )}
                    {!pwa.isInstalled && (
                      <button onClick={handleInstallClick}>
                        <span className="setting-icon">
                          <Download />
                        </span>
                        <span>
                          <b>Download Rajendra Traders App</b>
                          <small>Install on your phone or desktop for offline access</small>
                        </span>
                        <ChevronRight />
                      </button>
                    )}
                    {[
                      ['MapPin', 'Saved addresses', 'Manage your delivery locations'],
                      ['Heart', 'Wishlist', 'Your saved favourites'],
                      ['Bell', 'Notifications', 'Order updates and offers'],
                      ['CircleHelp', 'Help & support', 'We’re here to help'],
                      ['Store', 'About Rajendra Traders', 'Your neighbourhood grocery store'],
                    ].map(([ic, t, d]) => (
                      <button key={t} onClick={() => notify(t + ' section')}>
                        <span className="setting-icon">
                          {ic === 'MapPin' ? (
                            <MapPin />
                          ) : ic === 'Heart' ? (
                            <Heart />
                          ) : ic === 'Bell' ? (
                            <Bell />
                          ) : ic === 'Store' ? (
                            <Store />
                          ) : (
                            <CircleHelp />
                          )}
                        </span>
                        <span>
                          <b>{t}</b>
                          <small>{d}</small>
                        </span>
                        <ChevronRight />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              {page === 'dashboard' && (
                <>
                  <section className="admin-welcome">
                    <div>
                      <span className="eyebrow">MONDAY, 14 DECEMBER 2026 · STORE OVERVIEW</span>
                      <h1>
                        Good afternoon, {user.name || 'Owner'} <span>✦</span>
                      </h1>
                      <p>Here&apos;s what&apos;s happening at Rajendra Traders today.</p>
                    </div>
                    <div className="store-open">
                      <i /> Store is open
                    </div>
                  </section>
                  <div className="stats-grid">
                    <Stat icon={IndianRupee} label="Today's revenue" value={money(12450)} trend="12.8%" />
                    <Stat icon={ShoppingBag} label="Total orders" value={orders.length + 47} trend="8.2%" />
                    <Stat
                      icon={Clock}
                      label="Pending orders"
                      value={orders.filter((o) => !['Completed', 'Delivered'].includes(o.status)).length + 7}
                      tone="yellow"
                    />
                    <Stat icon={Package} label="Total products" value={products.length + 244} trend="Active" />
                  </div>
                  <div className="admin-grid">
                    <div className="panel chart-panel">
                      <div className="section-heading">
                        <div>
                          <span className="eyebrow">REVENUE OVERVIEW</span>
                          <h2>Sales performance</h2>
                        </div>
                        <select className="select-small">
                          <option>This week</option>
                          <option>This month</option>
                        </select>
                      </div>
                      <div className="chart-total">
                        <b>₹84,250</b>
                        <span>
                          <TrendingUp size={14} /> 14.5% vs last week
                        </span>
                      </div>
                      <div className="chart-wrap">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={[
                              { d: 'Mon', v: 6500 },
                              { d: 'Tue', v: 9200 },
                              { d: 'Wed', v: 7800 },
                              { d: 'Thu', v: 11500 },
                              { d: 'Fri', v: 9800 },
                              { d: 'Sat', v: 14200 },
                              { d: 'Sun', v: 12500 },
                            ]}
                          >
                            <defs>
                              <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#168342" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#168342" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ed" />
                            <XAxis
                              dataKey="d"
                              axisLine={false}
                              tickLine={false}
                              tick={{ fontSize: 11, fill: '#8b968e' }}
                            />
                            <Tooltip formatter={(v) => money(v)} />
                            <Area
                              type="monotone"
                              dataKey="v"
                              stroke="#168342"
                              strokeWidth={2.8}
                              fill="url(#greenFill)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="panel quick-panel">
                      <div className="section-heading">
                        <div>
                          <span className="eyebrow">NEEDS ATTENTION</span>
                          <h2>Low stock alert</h2>
                        </div>
                        <button className="text-link" onClick={() => go('inventory')}>
                          View all
                        </button>
                      </div>
                      {products
                        .filter((p) => p.stock <= 8)
                        .slice(0, 4)
                        .map((p) => (
                          <div className="low-stock" key={p.id}>
                            <img src={p.image} alt={p.name} />
                            <span>
                              <b>{p.name}</b>
                              <small>{p.stock === 0 ? 'Out of stock' : 'Only ' + p.stock + ' left'}</small>
                            </span>
                            <AlertTriangle size={17} color="#d99b27" />
                          </div>
                        ))}
                    </div>
                  </div>
                  <div className="panel recent-panel">
                    <div className="section-heading">
                      <div>
                        <span className="eyebrow">LATEST ACTIVITY</span>
                        <h2>Recent orders</h2>
                      </div>
                      <button className="text-link" onClick={() => go('orders')}>
                        View all orders <ChevronRight size={15} />
                      </button>
                    </div>
                    <OrdersTable orders={orders.slice(0, 4)} onStatus={updateStatus} />
                  </div>
                </>
              )}

              {page === 'orders' && (
                <>
                  <PageTitle
                    eyebrow="ORDER OPERATIONS"
                    title="Manage orders"
                    desc="Stay on top of every customer order."
                  />
                  <div className="admin-toolbar">
                    <div className="filter-chips">
                      {['All', 'Order Placed', 'Preparing', 'Ready', 'Completed'].map((t) => (
                        <button
                          key={t}
                          className={orderTab === t ? 'selected' : ''}
                          onClick={() => setOrderTab(t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <button className="outline-btn" onClick={() => notify('Order list refreshed')}>
                      <Filter size={16} /> Filter
                    </button>
                  </div>
                  <div className="orders-list">
                    {orders
                      .filter((o) => orderTab === 'All' || o.status === orderTab)
                      .map((o) => (
                        <OrderCard key={o.id} order={o} admin onStatus={updateStatus} />
                      ))}
                  </div>
                </>
              )}

              {page === 'products' && (
                <>
                  <PageTitle
                    eyebrow="YOUR CATALOGUE"
                    title="Product management"
                    desc="Add, update and organise your store products."
                  />
                  <div className="admin-toolbar">
                    <div className="searchbar compact">
                      <Search size={17} />
                      <input
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                    <button
                      className="primary-btn"
                      onClick={() => {
                        setEditing({
                          name: '',
                          category: cats[0][0],
                          weight: '1 pc',
                          price: '',
                          mrp: '',
                          stock: 0,
                          image: '',
                        });
                        setModal('product');
                      }}
                    >
                      <Plus size={17} /> Add product
                    </button>
                  </div>
                  <div className="panel table-panel">
                    <div className="table-scroll">
                      <table>
                        <thead>
                          <tr>
                            <th>PRODUCT</th>
                            <th>CATEGORY</th>
                            <th>PRICE</th>
                            <th>STOCK</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map((p) => (
                            <tr key={p.id}>
                              <td>
                                <div className="table-product">
                                  <img src={p.image} alt={p.name} />
                                  <span>
                                    <b>{p.name}</b>
                                    <small>{p.weight}</small>
                                  </span>
                                </div>
                              </td>
                              <td>{p.category}</td>
                              <td>
                                <b>{money(p.price)}</b>
                              </td>
                              <td>{p.stock}</td>
                              <td>
                                <span
                                  className={`status ${
                                    p.stock === 0 ? 'red' : p.stock <= 8 ? 'yellow' : 'green'
                                  }`}
                                >
                                  {p.stock === 0 ? 'Out of stock' : p.stock <= 8 ? 'Low stock' : 'In stock'}
                                </span>
                              </td>
                              <td>
                                <button
                                  className="table-action"
                                  onClick={() => {
                                    setEditing({ ...p });
                                    setModal('product');
                                  }}
                                >
                                  <Pencil size={15} />
                                </button>
                                <button
                                  className="table-action danger"
                                  onClick={() => {
                                    setProducts((v) => v.filter((x) => x.id !== p.id));
                                    notify('Product removed');
                                  }}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {page === 'inventory' && (
                <>
                  <PageTitle
                    eyebrow="STOCK CONTROL"
                    title="Inventory"
                    desc="Know what's available and what needs a restock."
                  />
                  <div className="stats-grid">
                    <Stat icon={Boxes} label="Total SKUs" value={products.length} />
                    <Stat
                      icon={CheckCircle2}
                      label="In stock"
                      value={products.filter((p) => p.stock > 8).length}
                    />
                    <Stat
                      icon={AlertTriangle}
                      label="Low stock"
                      value={products.filter((p) => p.stock > 0 && p.stock <= 8).length}
                      tone="yellow"
                    />
                    <Stat
                      icon={Package}
                      label="Out of stock"
                      value={products.filter((p) => p.stock === 0).length}
                      tone="red"
                    />
                  </div>
                  <div className="panel table-panel">
                    <div className="section-heading">
                      <div>
                        <span className="eyebrow">LIVE STOCK LEVELS</span>
                        <h2>Stock overview</h2>
                      </div>
                      <button className="outline-btn" onClick={() => notify('Stock report prepared')}>
                        <ChartNoAxesCombined size={16} /> Export report
                      </button>
                    </div>
                    <div className="table-scroll">
                      <table>
                        <thead>
                          <tr>
                            <th>PRODUCT</th>
                            <th>SKU</th>
                            <th>AVAILABLE</th>
                            <th>STOCK LEVEL</th>
                            <th>UPDATE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((p) => (
                            <tr key={p.id}>
                              <td>
                                <div className="table-product">
                                  <img src={p.image} alt={p.name} />
                                  <span>
                                    <b>{p.name}</b>
                                    <small>{p.weight}</small>
                                  </span>
                                </div>
                              </td>
                              <td>RT-{String(p.id).padStart(4, '0')}</td>
                              <td>
                                <b>{p.stock} units</b>
                              </td>
                              <td>
                                <span
                                  className={`status ${
                                    p.stock === 0 ? 'red' : p.stock <= 8 ? 'yellow' : 'green'
                                  }`}
                                >
                                  {p.stock === 0
                                    ? 'Out of stock'
                                    : p.stock <= 8
                                    ? 'Restock soon'
                                    : 'Healthy'}
                                </span>
                              </td>
                              <td>
                                <button
                                  className="outline-btn small"
                                  onClick={() => {
                                    setEditing({ ...p });
                                    setModal('stock');
                                  }}
                                >
                                  <Pencil size={14} /> Adjust
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {page === 'more' && (
                <>
                  <PageTitle
                    eyebrow="STORE CONTROL"
                    title="More tools"
                    desc="Manage your store settings and business."
                  />
                  <div className="more-grid">
                    <button
                      className="more-card"
                      onClick={() => {
                        setMode('customer');
                        go('home');
                      }}
                    >
                      <span>
                        <Store size={21} />
                      </span>
                      <b>Customer App</b>
                      <small>Preview the customer storefront</small>
                      <ChevronRight />
                    </button>
                    {!pwa.isInstalled && (
                      <button className="more-card" onClick={handleInstallClick}>
                        <span>
                          <Download size={21} />
                        </span>
                        <b>Download App (PWA)</b>
                        <small>Install Rajendra Traders on your device</small>
                        <ChevronRight />
                      </button>
                    )}
                    {[
                      ['Reports', 'Sales, revenue and performance', ChartNoAxesCombined],
                      ['Store settings', 'Store profile and operating hours', Settings],
                      ['Customers', 'View your customer base', UserRound],
                      ['Notifications', 'Order alerts and updates', Bell],
                    ].map(([t, d, I]) => (
                      <button className="more-card" key={t} onClick={() => notify(t + ' module')}>
                        <span>
                          <I size={21} />
                        </span>
                        <b>{t}</b>
                        <small>{d}</small>
                        <ChevronRight />
                      </button>
                    ))}
                  </div>
                  <div className="panel store-profile-panel">
                    <div className="brand-mark">
                      <ShoppingBasket />
                    </div>
                    <div>
                      <h2>Rajendra Traders</h2>
                      <p>Neighbourhood grocery store · Solapur · {displayPhone}</p>
                      <span className="status green">Store is open</span>
                    </div>
                    <button className="outline-btn" onClick={logoutUser}>
                      <LogOut size={14} /> Switch Account
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>

      <nav className="mobile-nav">
        {(mode === 'customer' ? navCustomer : navAdmin).map(([id, label, Icon]) => (
          <button key={id} className={page === id ? 'active' : ''} onClick={() => go(id)}>
            <span>
              <Icon size={20} />
              {id === 'cart' && count > 0 && <i>{count}</i>}
            </span>
            <small>{label}</small>
          </button>
        ))}
      </nav>

      {toast && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}

      {modal === 'payment' && (
        <Modal title="Secure online payment" close={() => setModal('')}>
          <div className="payment-demo">
            <div className="pay-success-icon">
              <CreditCard size={30} />
            </div>
            <h3>Razorpay checkout demo</h3>
            <p>This is a UI prototype. No real payment will be collected.</p>
            <div className="modal-total">
              <span>Amount payable</span>
              <b>{money(total)}</b>
            </div>
            <button
              className="primary-btn wide"
              onClick={() => {
                setPayment('Online');
                placeOrder();
              }}
            >
              Simulate successful payment
            </button>
            <button className="cancel-link" onClick={() => setModal('')}>
              Cancel payment
            </button>
          </div>
        </Modal>
      )}

      {modal === 'product' && (
        <Modal title={editing?.id ? 'Edit product' : 'Add new product'} close={() => setModal('')}>
          <div className="form-grid">
            <Field
              label="Product name"
              value={editing?.name || ''}
              change={(v) => setEditing({ ...editing, name: v })}
            />
            <label className="field">
              <span>Category</span>
              <select
                value={editing?.category || cats[0][0]}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              >
                {cats.map(([n]) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <Field
              label="Weight / variant"
              value={editing?.weight || ''}
              change={(v) => setEditing({ ...editing, weight: v })}
            />
            <Field
              label="Selling price (₹)"
              type="number"
              value={editing?.price ?? ''}
              change={(v) => setEditing({ ...editing, price: v })}
            />
            <Field
              label="MRP (₹)"
              type="number"
              value={editing?.mrp ?? ''}
              change={(v) => setEditing({ ...editing, mrp: v })}
            />
            <Field
              label="Available stock"
              type="number"
              value={editing?.stock ?? 0}
              change={(v) => setEditing({ ...editing, stock: v })}
            />
            <div className="field full">
              <span>Product image URL</span>
              <input
                value={editing?.image || ''}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>
          <button className="primary-btn wide" onClick={addProduct}>
            Save product
          </button>
        </Modal>
      )}

      {modal === 'stock' && (
        <Modal title="Adjust stock" close={() => setModal('')}>
          <p className="modal-desc">
            Update available quantity for <b>{editing?.name}</b>.
          </p>
          <Field
            label="Available units"
            type="number"
            value={editing?.stock ?? 0}
            change={(v) => setEditing({ ...editing, stock: v })}
          />
          <button
            className="primary-btn wide"
            onClick={() => {
              setProducts((v) =>
                v.map((p) => (p.id === editing.id ? { ...p, stock: +editing.stock } : p))
              );
              setModal('');
              notify('Stock updated');
            }}
          >
            Save stock
          </button>
        </Modal>
      )}

      {modal === 'install' && <InstallGuideModal close={() => setModal('')} />}
    </div>
  );
}

function LoginPage({ onLogin, onInstall, isInstalled, onInfo }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const submitPhone = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const matched = DEMO_ACCOUNTS.find((acc) => acc.phone === digits);
    if (matched) {
      onLogin(matched);
      return;
    }
    onLogin({
      id: 'customer-' + digits,
      role: 'customer',
      name: 'Customer',
      label: 'Customer Account',
      phone: digits,
      formattedPhone: formatPhone(digits),
      subtitle: 'Shop groceries, cart & orders',
    });
  };

  const quickLogin = (acc) => {
    setPhone(acc.phone);
    setError('');
    onLogin(acc);
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-hero">
          <img src="/login-hero.jpg" alt="Rajendra Traders — Your Daily Needs, Just a Tap Away" />
          {!isInstalled && (
            <button type="button" className="login-install-pill" onClick={onInstall}>
              <Download size={14} /> Install App
            </button>
          )}
        </div>

        <div className="login-body">
          <div className="login-title-wrap">
            <h1>Welcome Back!</h1>
            <svg className="login-sparkle" viewBox="0 0 36 32" fill="none" aria-hidden="true">
              <path d="M8 14L13 3" stroke="#F5C94C" strokeWidth="3" strokeLinecap="round" />
              <path d="M16 18L26 9" stroke="#F5C94C" strokeWidth="3" strokeLinecap="round" />
              <path d="M19 25L32 22" stroke="#F5C94C" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <p className="login-sub">Login to shop your everyday essentials.</p>

          <form onSubmit={submitPhone} className="login-form">
            <div className={`phone-box ${error ? 'has-error' : ''}`}>
              <span className="country-code">+91</span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setPhone(v);
                  if (error) setError('');
                }}
              />
            </div>
            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-continue">
              Continue <ArrowRight size={19} />
            </button>
          </form>

          <p className="login-terms">
            By continuing, you agree to our{' '}
            <button type="button" onClick={() => onInfo('Rajendra Traders Terms & Conditions')}>
              Terms &amp; Conditions
            </button>{' '}
            and{' '}
            <button type="button" onClick={() => onInfo('Rajendra Traders Privacy Policy')}>
              Privacy Policy
            </button>
            .
          </p>

          <div className="demo-divider">
            <span>QUICK DEMO ACCOUNTS</span>
          </div>

          <div className="demo-accounts">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                className={`demo-account-card ${acc.role}`}
                onClick={() => quickLogin(acc)}
              >
                <span className="demo-icon">
                  {acc.role === 'admin' ? <ShieldCheck size={19} /> : <UserRound size={19} />}
                </span>
                <span className="demo-meta">
                  <b>
                    {acc.role === 'admin' ? 'Admin Login' : 'Customer Login'}
                    <em>{acc.name}</em>
                  </b>
                  <small>
                    <Phone size={11} /> {acc.formattedPhone}
                  </small>
                  <span>{acc.subtitle}</span>
                </span>
                <span className="demo-go">
                  Login <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>

          {!isInstalled && (
            <button type="button" className="pwa-banner-btn" onClick={onInstall}>
              <Smartphone size={16} />
              <span>Download as App (PWA) — Works offline &amp; fast</span>
              <Download size={15} />
            </button>
          )}
        </div>

        <div className="login-bottom-wave" aria-hidden="true" />
      </div>
    </div>
  );
}

function InstallGuideModal({ close }) {
  const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);
  return (
    <Modal title="Download Rajendra Traders App" close={close}>
      <div className="install-guide">
        <div className="install-guide-icon">
          <img src="/icons/icon-192.png" alt="Rajendra Traders icon" />
        </div>
        <h3>Install as a Mobile or Desktop App</h3>
        <p>
          Add <b>Rajendra Traders</b> to your home screen for full-screen app experience and offline
          access.
        </p>
        {isIOS ? (
          <ol className="install-steps">
            <li>
              Tap the <b>Share</b> button <Share size={14} /> in Safari&apos;s toolbar.
            </li>
            <li>
              Scroll down and tap <b>Add to Home Screen</b>.
            </li>
            <li>
              Tap <b>Add</b> in the top-right corner.
            </li>
          </ol>
        ) : (
          <ol className="install-steps">
            <li>
              In Chrome or Edge, click the <b>Install</b> icon in the address bar (or open the browser
              menu <b>⋮</b>).
            </li>
            <li>
              Select <b>Install Rajendra Traders</b> or <b>Add to Home screen</b>.
            </li>
            <li>Launch it anytime directly from your home screen or desktop.</li>
          </ol>
        )}
        <button className="primary-btn wide" onClick={close}>
          Got it
        </button>
      </div>
    </Modal>
  );
}

function ProductGrid({ products, cart, add, change, open }) {
  return products.length ? (
    <div className="product-grid">
      {products.map((p) => (
        <article className="product-card" key={p.id}>
          <div
            className="product-photo"
            role="button"
            tabIndex={0}
            style={{ cursor: 'pointer' }}
            onClick={() => open(p)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open(p);
              }
            }}
          >
            <img src={p.image} alt={p.name} loading="lazy" onError={onImgError} />
            <span className="product-tag">{p.tag}</span>
            <button
              type="button"
              className="heart-mini"
              aria-label={`Wishlist ${p.name}`}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              ♡
            </button>
          </div>
          <div className="product-meta">
            <small>{p.category}</small>
            <button className="product-name" onClick={() => open(p)}>
              {p.name}
            </button>
            <span className="weight">{p.weight}</span>
            <div className="product-bottom">
              <div>
                <b>{money(p.price)}</b>
                {p.mrp > p.price && <del>{money(p.mrp)}</del>}
              </div>
              {cart[p.id] ? (
                <Qty qty={cart[p.id]} change={(d) => change(p.id, d)} />
              ) : (
                <button className="add-btn" onClick={() => add(p)}>
                  <Plus size={16} /> ADD
                </button>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <Empty icon={Search} title="No products found" desc="Try another search or category." />
  );
}

function Qty({ qty, change }) {
  return (
    <div className="qty-control">
      <button onClick={() => change(-1)}>
        <Minus size={13} />
      </button>
      <b>{qty}</b>
      <button onClick={() => change(1)}>
        <Plus size={13} />
      </button>
    </div>
  );
}

function PageTitle({ eyebrow, title, desc }) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );
}

function OrderSummary({ subtotal, delivery, total, action, label }) {
  return (
    <div className="order-summary">
      <h3>Price details</h3>
      <div>
        <span>Item total</span>
        <b>{money(subtotal)}</b>
      </div>
      <div>
        <span>Delivery fee</span>
        <b className={delivery === 0 ? 'free' : ''}>{delivery === 0 ? 'FREE' : money(delivery)}</b>
      </div>
      {delivery > 0 && (
        <small className="delivery-hint">Add {money(299 - subtotal)} more for free delivery</small>
      )}
      <div className="summary-total">
        <span>Grand total</span>
        <b>{money(total)}</b>
      </div>
      <button className="primary-btn wide" onClick={action}>
        {label}
        <ChevronRight size={17} />
      </button>
      <p className="summary-foot">
        <CheckCircle2 size={14} /> No hidden charges
      </p>
    </div>
  );
}

function Empty({ icon: Icon, title, desc, action, onClick }) {
  return (
    <div className="empty-state">
      <span>
        <Icon size={34} />
      </span>
      <h2>{title}</h2>
      <p>{desc}</p>
      {action && (
        <button className="primary-btn" onClick={onClick}>
          {action}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

function PanelTitle({ n, title }) {
  return (
    <div className="panel-title">
      <span>{n}</span>
      <h3>{title}</h3>
    </div>
  );
}

function Stat({ icon: Icon, label, value, trend, tone }) {
  return (
    <div className="stat-card">
      <span className={`stat-icon ${tone || ''}`}>
        <Icon size={20} />
      </span>
      <small>{label}</small>
      <b>{value}</b>
      {trend && (
        <em>
          <TrendingUp size={13} />
          {trend}
        </em>
      )}
    </div>
  );
}

function OrderCard({ order, admin, onStatus }) {
  const steps = ['Order Placed', 'Preparing', 'Ready', 'Completed'];
  const next = steps[Math.min(steps.indexOf(order.status) + 1, 3)] || 'Preparing';
  return (
    <div className="order-card">
      <div className="order-card-top">
        <div>
          <small>ORDER ID</small>
          <b>{order.id}</b>
        </div>
        <span
          className={`status ${
            order.status === 'Completed' ? 'green' : order.status === 'Ready' ? 'blue' : 'yellow'
          }`}
        >
          {order.status}
        </span>
      </div>
      <div className="order-card-mid">
        <div className="order-thumbs">
          {order.items.slice(0, 3).map((p, i) => (
            <img key={i} src={p.image} alt={p.name} />
          ))}
        </div>
        <div className="order-items-text">
          <b>
            {order.items.length} products · {order.items.reduce((s, p) => s + p.qty, 0)} items
          </b>
          <small>{order.items.map((p) => p.name).join(', ')}</small>
        </div>
        <strong>{money(order.total)}</strong>
      </div>
      <div className="order-card-bottom">
        <span>
          <Clock size={14} /> {order.date} · {order.payment}
        </span>
        {admin ? (
          <button className="outline-btn small" onClick={() => onStatus(order.id, next)}>
            {order.status === 'Completed' ? 'Completed' : 'Mark ' + next}
          </button>
        ) : (
          <span className="text-link">
            Track order <ChevronRight size={14} />
          </span>
        )}
      </div>
    </div>
  );
}

function OrdersTable({ orders, onStatus }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>ORDER</th>
            <th>CUSTOMER</th>
            <th>ITEMS</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>
                <b>{o.id}</b>
                <small className="table-sub">{o.date}</small>
              </td>
              <td>{o.customer}</td>
              <td>{o.items.length} products</td>
              <td>
                <b>{money(o.total)}</b>
              </td>
              <td>
                <span className="status yellow">{o.status}</span>
              </td>
              <td>
                <button
                  className="table-action"
                  onClick={() => onStatus(o.id, o.status === 'Completed' ? 'Completed' : 'Preparing')}
                >
                  <Eye size={15} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Modal({ title, close, children }) {
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, change, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} onChange={(e) => change(e.target.value)} />
    </label>
  );
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

createRoot(document.getElementById('root')).render(<App />);
