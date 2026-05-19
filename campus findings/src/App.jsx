import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ChatWidget from './components/ChatWidget';
import { Sparkles, ArrowRight, BookOpen, Laptop, Home, X, Plus, Heart, ShieldCheck, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [activeChat, setActiveChat] = useState({ name: 'AI Assistant', isAI: true, isOpen: false });
  
  // New States
  const [searchQuery, setSearchQuery] = useState('');
  const [savedItems, setSavedItems] = useState([]);
  const [activeItem, setActiveItem] = useState(null); // For Item Details Modal
  const [toasts, setToasts] = useState([]);
  const [aiPriceSuggestion, setAiPriceSuggestion] = useState(null);

  // Auth States
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });

  const [listings, setListings] = useState([
    {
      id: 1,
      title: 'Introduction to Algorithms, 3rd Edition',
      price: '600',
      category: 'Books & Notes',
      sellerName: 'David M.',
      sellerVerified: true,
      condition: 'Good',
      pricePrediction: 'fair',
      description: 'Used for one semester. Some highlighting in chapter 2, otherwise in great shape. Classic textbook for CS majors.'
    },
    {
      id: 2,
      title: 'Sony WH-1000XM4 Noise Canceling Headphones',
      price: '11,000',
      category: 'Gadgets & Tech',
      sellerName: 'Emma R.',
      sellerVerified: true,
      condition: 'Used',
      pricePrediction: 'underpriced',
      description: 'Upgraded to XM5s. Pads were replaced recently. Comes with original case and aux cable. Amazing battery life.'
    },
    {
      id: 3,
      title: 'Graphing Calculator TI-84 Plus CE',
      price: '4,500',
      category: 'Gadgets & Tech',
      sellerName: 'John T.',
      sellerVerified: false,
      condition: 'Fair',
      pricePrediction: 'overpriced',
      description: 'A bit scuffed on the back but works perfectly. Needs a standard micro-USB to charge. Perfect for Calculus.'
    },
    {
      id: 4,
      title: 'Physics for Scientists and Engineers',
      price: '550',
      category: 'Books & Notes',
      sellerName: 'Sarah K.',
      sellerVerified: true,
      condition: 'Like New',
      pricePrediction: 'underpriced',
      description: 'Hardcover edition. Never used it because my professor uploaded PDFs. Absolute mint condition.'
    }
  ]);

  const [newItem, setNewItem] = useState({ title: '', price: '', category: 'Books & Notes', condition: 'Good', description: '' });

  // Add a Toast
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // AI Price Suggester Logic
  useEffect(() => {
    if (newItem.title.length > 3) {
      const lower = newItem.title.toLowerCase();
      if (lower.includes('book') || lower.includes('edition')) setAiPriceSuggestion('₹400 - ₹800');
      else if (lower.includes('calc')) setAiPriceSuggestion('₹3,000 - ₹5,000');
      else if (lower.includes('phone') || lower.includes('laptop')) setAiPriceSuggestion('₹10,000 - ₹30,000');
      else setAiPriceSuggestion('₹500 - ₹2,000');
    } else {
      setAiPriceSuggestion(null);
    }
  }, [newItem.title]);

  const categories = [
    { name: 'Books & Notes', icon: <BookOpen size={24} />, count: listings.filter(l => l.category === 'Books & Notes').length },
    { name: 'Gadgets & Tech', icon: <Laptop size={24} />, count: listings.filter(l => l.category === 'Gadgets & Tech').length },
    { name: 'Dorm & Rent', icon: <Home size={24} />, count: listings.filter(l => l.category === 'Dorm & Rent').length }
  ];

  // Filtering Logic (Search + Category)
  let filteredListings = listings;
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filteredListings = filteredListings.filter(l => 
      l.title.toLowerCase().includes(q) || l.description.toLowerCase().includes(q)
    );
  } else {
    filteredListings = activeCategory === 'All' ? listings : listings.filter(l => l.category === activeCategory);
    if (activeCategory === 'Wishlist') {
      filteredListings = listings.filter(l => savedItems.includes(l.id));
    }
  }

  const handleAddListing = (e) => {
    e.preventDefault();
    const newId = Date.now();
    setListings([{
      id: newId,
      ...newItem,
      sellerName: user ? user.name : 'Unknown', // Current user

      sellerVerified: true,
      pricePrediction: 'fair' // Mock AI prediction
    }, ...listings]);
    setIsSellModalOpen(false);
    setNewItem({ title: '', price: '', category: 'Books & Notes', condition: 'Good', description: '' });
    setActiveCategory('All');
    showToast('Listing posted successfully!', 'success');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: 'Alex D.', email: authForm.email });
    setIsLoginModalOpen(false);
    setAuthForm({ email: '', password: '', name: '' });
    showToast('Logged in successfully!', 'success');
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setUser({ name: authForm.name || 'New User', email: authForm.email });
    setIsSignUpModalOpen(false);
    setAuthForm({ email: '', password: '', name: '' });
    showToast('Account created successfully!', 'success');
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Logged out successfully', 'success');
  };

  const handleContactSeller = (sellerName) => {
    setActiveItem(null); // Close modal if open
    setActiveChat({ name: sellerName, isAI: false, isOpen: true });
  };

  const openAIChat = () => {
    setActiveChat({ name: 'AI Assistant', isAI: true, isOpen: true });
  };

  const toggleWishlist = (id) => {
    if (savedItems.includes(id)) {
      setSavedItems(savedItems.filter(itemId => itemId !== id));
      showToast('Removed from wishlist');
    } else {
      setSavedItems([...savedItems, id]);
      showToast('Added to wishlist', 'success');
    }
  };

  return (
    <>
      {/* Ambient Background Orbs */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: -1 }}>
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          style={{ position: 'absolute', top: '10%', left: '15%', width: '400px', height: '400px', background: 'rgba(6, 182, 212, 0.15)', filter: 'blur(80px)', borderRadius: '50%' }}
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, 100, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ position: 'absolute', bottom: '10%', right: '10%', width: '500px', height: '500px', background: 'rgba(59, 130, 246, 0.15)', filter: 'blur(100px)', borderRadius: '50%' }}
        />
      </div>

      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onViewWishlist={() => setActiveCategory('Wishlist')}
        showToast={showToast}
        user={user}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onSignUpClick={() => setIsSignUpModalOpen(true)}
        onLogout={handleLogout}
      />
      
      <main className="container pb-12">
        {/* Hero Section */}
        <section className="mt-8 mb-12 flex flex-col items-center text-center" style={{ padding: '60px 0' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge badge-primary mb-4" 
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            <Sparkles size={16} /> Welcome to the smartest campus marketplace
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ fontSize: '64px', maxWidth: '800px', lineHeight: 1.1, margin: '0 0 24px 0' }}
          >
            Buy, Sell & Rent with <br/>
            <span className="text-gradient">Verified Students.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted" 
            style={{ fontSize: '20px', maxWidth: '600px', marginBottom: '32px' }}
          >
            Exchange resources securely within your campus community powered by AI pricing and verified interactions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-4"
          >
            <button className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '16px' }} onClick={() => {
              if (user) {
                setIsSellModalOpen(true);
              } else {
                setIsLoginModalOpen(true);
                showToast('Please log in to start selling');
              }
            }}>
              Start Selling <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline" style={{ padding: '14px 28px', fontSize: '16px' }} onClick={() => {
              setActiveCategory('All');
              window.scrollTo({ top: document.getElementById('listings').offsetTop - 100, behavior: 'smooth' });
            }}>
              Browse Listings
            </button>
          </motion.div>
        </section>

        {/* Categories Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 style={{ margin: 0 }}>Browse by Category</h2>
            {activeCategory !== 'All' && (
              <button className="btn btn-outline" style={{ border: 'none', color: 'var(--accent-primary)' }} onClick={() => setActiveCategory('All')}>
                Clear Filter
              </button>
            )}
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                whileHover={{ y: -5, background: 'rgba(255, 255, 255, 0.12)' }}
                onClick={() => {
                  setActiveCategory(cat.name);
                  window.scrollTo({ top: document.getElementById('listings').offsetTop - 100, behavior: 'smooth' });
                }}
                className="glass p-6" 
                style={{ 
                  borderRadius: 'var(--radius)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px', 
                  cursor: 'pointer',
                  border: activeCategory === cat.name ? '1px solid var(--accent-primary)' : '1px solid rgba(255, 255, 255, 0.08)',
                  background: activeCategory === cat.name ? 'var(--accent-glow)' : 'var(--bg-card)'
                }}
              >
                <div style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', color: 'var(--accent-primary)' }}>
                  {cat.icon}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>{cat.name}</h3>
                  <span className="text-muted" style={{ fontSize: '14px' }}>{cat.count} listings</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Marketplace Listings */}
        <section id="listings">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="text-gradient" size={24} />
              <h2 style={{ margin: 0 }}>
                {searchQuery ? `Search Results for "${searchQuery}"` : 
                 activeCategory === 'Wishlist' ? 'Your Saved Items' : 
                 activeCategory === 'All' ? 'Smart Recommendations' : `${activeCategory} Listings`}
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-auto gap-6">
            <AnimatePresence mode="popLayout">
              {filteredListings.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}
                >
                  No items found.
                </motion.div>
              ) : (
                filteredListings.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.05 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    layout
                  >
                    <ProductCard 
                      {...item} 
                      isSaved={savedItems.includes(item.id)}
                      onToggleSave={() => toggleWishlist(item.id)}
                      onContact={() => handleContactSeller(item.sellerName)}
                      onClick={() => setActiveItem(item)}
                    />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Start Selling Modal */}
      <AnimatePresence>
        {isSellModalOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsSellModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="glass"
              style={{ position: 'relative', width: '100%', maxWidth: '500px', padding: '32px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div style={{ padding: '8px', background: 'var(--accent-glow)', borderRadius: '12px', color: 'var(--accent-primary)' }}>
                    <Plus size={20} />
                  </div>
                  <h2 style={{ margin: 0 }}>Create New Listing</h2>
                </div>
                <button className="btn-icon" onClick={() => setIsSellModalOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddListing} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Item Title</label>
                  <input 
                    type="text" 
                    value={newItem.title}
                    onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                    placeholder="e.g. Physics Textbook"
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                    required
                  />
                  {aiPriceSuggestion && (
                    <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '12px', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Sparkles size={12} /> AI Suggests: {aiPriceSuggestion}
                    </motion.div>
                  )}
                </div>
                
                <div className="flex gap-4">
                  <div className="flex flex-col gap-2" style={{ flex: 1 }}>
                    <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Price (₹)</label>
                    <input 
                      type="number" 
                      value={newItem.price}
                      onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                      placeholder="e.g. 500"
                      style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2" style={{ flex: 1 }}>
                    <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Category</label>
                    <select 
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                      style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit', appearance: 'none' }}
                    >
                      <option value="Books & Notes" style={{ color: 'black' }}>Books & Notes</option>
                      <option value="Gadgets & Tech" style={{ color: 'black' }}>Gadgets & Tech</option>
                      <option value="Dorm & Rent" style={{ color: 'black' }}>Dorm & Rent</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Description & Condition</label>
                  <textarea 
                    value={newItem.description}
                    onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                    placeholder="Describe the condition and any other details..."
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit', resize: 'vertical', minHeight: '80px' }}
                    required
                  />
                </div>
                
                <div className="flex justify-end gap-3 mt-4">
                  <button type="button" className="btn btn-outline" onClick={() => setIsSellModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Sparkles size={16} /> Post Listing
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Item Details Modal */}
      <AnimatePresence>
        {activeItem && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setActiveItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass"
              style={{ position: 'relative', width: '100%', maxWidth: '600px', borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '250px', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <Tag size={64} opacity={0.2} />
                <button className="btn-icon" onClick={() => setActiveItem(null)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.5)' }}>
                  <X size={20} />
                </button>
              </div>
              <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="badge mb-2" style={{ background: 'rgba(255,255,255,0.1)' }}>{activeItem.category}</div>
                    <h2 style={{ margin: 0, fontSize: '28px' }}>{activeItem.title}</h2>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-main)' }}>₹{activeItem.price}</div>
                </div>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{activeItem.description}</p>
                
                <div className="flex items-center gap-4 py-4" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Condition</span>
                    <div style={{ fontWeight: 500 }}>{activeItem.condition}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Seller</span>
                    <div className="flex items-center gap-2" style={{ fontWeight: 500 }}>
                      {activeItem.sellerName}
                      {activeItem.sellerVerified && <ShieldCheck size={14} color="var(--accent-success)" />}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button className="btn btn-outline" onClick={() => toggleWishlist(activeItem.id)}>
                    <Heart size={16} fill={savedItems.includes(activeItem.id) ? 'white' : 'none'} /> 
                    {savedItems.includes(activeItem.id) ? 'Saved' : 'Save'}
                  </button>
                  <button className="btn btn-primary" onClick={() => handleContactSeller(activeItem.sellerName)}>
                    Contact Seller
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ChatWidget 
        activeChat={activeChat} 
        setActiveChat={setActiveChat} 
        onAIClick={openAIChat} 
      />

      {/* Auth Modals */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsLoginModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass"
              style={{ position: 'relative', width: '100%', maxWidth: '400px', padding: '32px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div className="flex justify-between items-center">
                <h2 style={{ margin: 0 }}>Welcome Back</h2>
                <button className="btn-icon" onClick={() => setIsLoginModalOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Email (University Email)</label>
                  <input 
                    type="email" required
                    value={authForm.email} onChange={e => setAuthForm({...authForm, email: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Password</label>
                  <input 
                    type="password" required
                    value={authForm.password} onChange={e => setAuthForm({...authForm, password: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary mt-2" style={{ width: '100%', justifyContent: 'center' }}>
                  Log In
                </button>
              </form>
              <div style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
                Don't have an account? <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }} onClick={() => { setIsLoginModalOpen(false); setIsSignUpModalOpen(true); }}>Sign Up</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSignUpModalOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsSignUpModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass"
              style={{ position: 'relative', width: '100%', maxWidth: '400px', padding: '32px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div className="flex justify-between items-center">
                <h2 style={{ margin: 0 }}>Create Account</h2>
                <button className="btn-icon" onClick={() => setIsSignUpModalOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSignUp} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Full Name</label>
                  <input 
                    type="text" required
                    value={authForm.name} onChange={e => setAuthForm({...authForm, name: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>University Email</label>
                  <input 
                    type="email" required
                    value={authForm.email} onChange={e => setAuthForm({...authForm, email: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Password</label>
                  <input 
                    type="password" required
                    value={authForm.password} onChange={e => setAuthForm({...authForm, password: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary mt-2" style={{ width: '100%', justifyContent: 'center' }}>
                  Sign Up
                </button>
              </form>
              <div style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
                Already have an account? <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }} onClick={() => { setIsSignUpModalOpen(false); setIsLoginModalOpen(true); }}>Log In</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Container */}
      <div style={{ position: 'fixed', bottom: '24px', left: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="glass"
              style={{
                padding: '12px 20px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: 'var(--shadow-lg)',
                borderLeft: `4px solid ${toast.type === 'success' ? 'var(--accent-success)' : 'var(--accent-primary)'}`
              }}
            >
              <Sparkles size={16} color={toast.type === 'success' ? 'var(--accent-success)' : 'var(--accent-primary)'} />
              <span style={{ fontSize: '14px', fontWeight: 500 }}>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
