import React, { useState } from 'react';
import { Search, Bell, MessageSquare, ShieldCheck, User, Settings, LogOut, Edit3, X, Save, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ searchQuery, setSearchQuery, onViewWishlist, showToast, user, onLoginClick, onSignUpClick, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Profile Editor State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Alex D.',
    major: 'Computer Science',
    bio: 'Looking for cheap tech and physics books.'
  });

  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Sarah K. sent you a message about the Physics book', time: '2m ago', unread: true },
    { id: 2, text: 'Price drop alert: Sony Headphones are now ₹11,000', time: '1h ago', unread: true },
    { id: 3, text: 'Your listing "Graphing Calculator" was approved', time: '2h ago', unread: false }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const markRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };
  
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsEditingProfile(false);
    if (showToast) showToast('Profile updated successfully!', 'success');
  };

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass" 
        style={{ position: 'sticky', top: 0, zIndex: 50, padding: '16px 0' }}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              padding: '8px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShieldCheck size={24} color="white" />
            </div>
            <h1 style={{ fontSize: '24px', margin: 0 }} className="text-gradient">CampusMart</h1>
          </div>

          {/* Search Bar */}
          <div style={{ flex: 1, maxWidth: '500px', margin: '0 24px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books, gadgets, notes..." 
              style={{
                width: '100%',
                padding: '12px 16px 12px 44px',
                borderRadius: '100px',
                border: '1px solid var(--border)',
                background: 'rgba(255, 255, 255, 0.03)',
                color: 'var(--text-main)',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          {/* Actions & Profile */}
          <div className="flex items-center gap-4">
            
            {user ? (
              <>
                {/* Notifications Dropdown */}
                <div style={{ position: 'relative' }}>
                  <button className="btn-icon" onClick={() => setShowNotifications(!showNotifications)} style={{ position: 'relative' }}>
                    <Bell size={20} />
                    {/* Notification dot */}
                    {unreadCount > 0 && <span style={{ position: 'absolute', top: 6, right: 8, width: 8, height: 8, background: 'var(--accent-danger)', borderRadius: '50%' }}></span>}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="glass"
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 10px)',
                          right: 0,
                          width: '320px',
                          borderRadius: 'var(--radius)',
                          padding: '16px',
                          boxShadow: 'var(--shadow-lg)',
                          zIndex: 100
                        }}
                      >
                        <div className="flex justify-between items-center mb-4">
                          <h3 style={{ margin: 0, fontSize: '16px' }}>Notifications</h3>
                          {unreadCount > 0 && (
                            <span style={{ fontSize: '12px', color: 'var(--accent-primary)', cursor: 'pointer' }} onClick={markAllRead}>Mark all read</span>
                          )}
                        </div>
                        <div className="flex flex-col gap-3">
                          {notifications.map(notif => (
                            <div key={notif.id} className="flex gap-3" onClick={() => markRead(notif.id)} style={{ padding: '8px', borderRadius: '8px', background: notif.unread ? 'rgba(255,255,255,0.05)' : 'transparent', cursor: notif.unread ? 'pointer' : 'default' }}>
                              <div style={{ width: 8, height: 8, borderRadius: '50%', background: notif.unread ? 'var(--accent-primary)' : 'transparent', marginTop: 6, flexShrink: 0 }}></div>
                              <div>
                                <p style={{ fontSize: '13px', margin: '0 0 4px 0', color: notif.unread ? 'white' : 'var(--text-muted)' }}>{notif.text}</p>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{notif.time}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div style={{ width: '1px', height: '24px', background: 'var(--border)', margin: '0 8px' }}></div>
                
                {/* Verified User Profile */}
                <div style={{ position: 'relative' }}>
                  <div className="flex items-center gap-2" style={{ cursor: 'pointer' }} onClick={() => setShowProfileMenu(!showProfileMenu)}>
                    <div style={{ position: 'relative' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={20} color="var(--text-muted)" />
                      </div>
                      <div style={{ position: 'absolute', bottom: -2, right: -2, background: 'var(--bg)', borderRadius: '50%', padding: '2px' }}>
                        <ShieldCheck size={14} color="var(--accent-success)" />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{user.name}</span>
                      <span className="badge badge-success" style={{ fontSize: '10px', padding: '2px 6px' }}>Verified Student</span>
                    </div>
                  </div>

                  {/* Profile Dropdown Menu */}
                  <AnimatePresence>
                    {showProfileMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="glass"
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 10px)',
                          right: 0,
                          width: '220px',
                          borderRadius: 'var(--radius)',
                          padding: '8px',
                          boxShadow: 'var(--shadow-lg)',
                          zIndex: 100
                        }}
                      >
                        <div className="flex flex-col gap-1">
                          <button 
                            className="flex items-center gap-3" 
                            style={{ padding: '10px 12px', width: '100%', borderRadius: '8px', color: 'var(--text-main)', transition: 'background 0.2s', textAlign: 'left' }} 
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} 
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                            onClick={() => { setShowProfileMenu(false); onViewWishlist(); }}
                          >
                            <Heart size={16} /> <span style={{ fontSize: '14px' }}>My Wishlist</span>
                          </button>
                          <button 
                            className="flex items-center gap-3" 
                            style={{ padding: '10px 12px', width: '100%', borderRadius: '8px', color: 'var(--text-main)', transition: 'background 0.2s', textAlign: 'left' }} 
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} 
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                            onClick={() => { setShowProfileMenu(false); setIsEditingProfile(true); }}
                          >
                            <Edit3 size={16} /> <span style={{ fontSize: '14px' }}>Edit Profile</span>
                          </button>
                          <button className="flex items-center gap-3" style={{ padding: '10px 12px', width: '100%', borderRadius: '8px', color: 'var(--text-main)', transition: 'background 0.2s', textAlign: 'left' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                            <Settings size={16} /> <span style={{ fontSize: '14px' }}>Settings</span>
                          </button>
                          <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }}></div>
                          <button 
                            className="flex items-center gap-3" 
                            style={{ padding: '10px 12px', width: '100%', borderRadius: '8px', color: 'var(--accent-danger)', transition: 'background 0.2s', textAlign: 'left' }} 
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'} 
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                            onClick={() => { setShowProfileMenu(false); onLogout(); }}
                          >
                            <LogOut size={16} /> <span style={{ fontSize: '14px' }}>Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={onLoginClick}>
                  Log In
                </button>
                <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={onSignUpClick}>
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Profile Edit Modal */}
      <AnimatePresence>
        {isEditingProfile && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsEditingProfile(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="glass"
              style={{ position: 'relative', width: '100%', maxWidth: '500px', padding: '32px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div className="flex justify-between items-center">
                <h2 style={{ margin: 0 }}>Edit Profile</h2>
                <button className="btn-icon" onClick={() => setIsEditingProfile(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Display Name</label>
                  <input 
                    type="text" 
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Major / Department</label>
                  <input 
                    type="text" 
                    value={profileData.major}
                    onChange={(e) => setProfileData({...profileData, major: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit' }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Bio</label>
                  <textarea 
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none', fontFamily: 'inherit', resize: 'vertical', minHeight: '100px' }}
                  />
                </div>
                
                <div className="flex justify-end gap-3 mt-4">
                  <button type="button" className="btn btn-outline" onClick={() => setIsEditingProfile(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Save size={16} /> Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
