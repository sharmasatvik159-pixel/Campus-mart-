import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Tag, TrendingUp, TrendingDown, CheckCircle2, Heart } from 'lucide-react';

export default function ProductCard({ 
  title, 
  price, 
  image, 
  category, 
  sellerName, 
  sellerVerified, 
  condition,
  pricePrediction, // 'fair', 'underpriced', 'overpriced'
  description,
  onContact,
  isSaved,
  onToggleSave,
  onClick
}) {
  
  const getPredictionBadge = () => {
    switch(pricePrediction) {
      case 'fair':
        return (
          <div className="badge badge-success">
            <CheckCircle2 size={12} />
            <span>Fair Price</span>
          </div>
        );
      case 'underpriced':
        return (
          <div className="badge badge-primary">
            <TrendingDown size={12} />
            <span>Great Deal</span>
          </div>
        );
      case 'overpriced':
        return (
          <div className="badge badge-warning">
            <TrendingUp size={12} />
            <span>High Price</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -12, scale: 1.02, boxShadow: '12px 20px 40px -10px rgba(0,243,255,0.3)', rotateX: 2, rotateY: -2 }}
      className="glass"
      onClick={onClick}
      style={{ 
        borderRadius: '20px', 
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        cursor: onClick ? 'pointer' : 'default'
      }}
    >
      {/* Top Image Area */}
      <div style={{ height: '180px', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        {image ? (
            <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <Tag size={48} opacity={0.2} />
          )}
        
        {/* Top Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '8px' }}>
          <div className="badge" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}>
            {category}
          </div>
        </div>

        {/* Wishlist and AI Price Prediction Badge */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* Wishlist Heart */}
          <button 
            className="btn-icon" 
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleSave) onToggleSave();
            }}
            style={{ 
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: isSaved ? 'var(--accent-danger)' : 'white',
              width: '28px', height: '28px'
            }}
          >
            <Heart size={14} fill={isSaved ? 'var(--accent-danger)' : 'none'} />
          </button>

          <div style={{ position: 'relative' }}>
            {getPredictionBadge()}
            {/* Small AI indicator */}
            <div style={{ position: 'absolute', top: '-6px', right: '-6px', background: 'var(--accent-primary)', borderRadius: '50%', padding: '2px', boxShadow: '0 0 10px var(--accent-glow)' }}>
              <Sparkles size={10} color="white" />
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col gap-2" style={{ flex: 1 }}>
        <div className="flex justify-between items-start">
          <h3 style={{ fontSize: '18px', margin: 0, color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {title}
          </h3>
        </div>
        
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-main)' }}>
          ₹{price}
        </div>

        <div className="text-muted" style={{ fontSize: '13px' }}>
          Condition: <span style={{ color: 'var(--text-main)' }}>{condition}</span>
        </div>

        {description && (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {description}
          </p>
        )}

        <div style={{ flex: 1 }}></div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border)', margin: '12px 0' }}></div>

        {/* Seller Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{sellerName.charAt(0)}</span>
            </div>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{sellerName}</span>
            {sellerVerified && <ShieldCheck size={14} color="var(--accent-success)" />}
          </div>
          <button 
            className="btn btn-primary" 
            style={{ padding: '6px 12px', fontSize: '12px' }}
            onClick={(e) => {
              e.stopPropagation();
              if (onContact) onContact();
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </motion.div>
  );
}
