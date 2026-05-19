import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';

export default function ChatWidget({ activeChat, setActiveChat, onAIClick }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Initialize chat based on activeChat state
  useEffect(() => {
    if (activeChat.isOpen) {
      if (activeChat.isAI) {
        setMessages([{ id: 1, sender: 'AI', text: 'Hi! I am your AI Campus Assistant. I can scan the marketplace and compare listings for you. What are you looking for?', isMe: false }]);
      } else {
        setMessages([{ id: 1, sender: activeChat.name, text: `Hi, I saw you were interested in my listing.`, isMe: false }]);
      }
    }
  }, [activeChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (activeChat.isOpen) {
      scrollToBottom();
    }
  }, [messages, activeChat.isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newMsg = { id: Date.now(), sender: 'Me', text: inputValue, isMe: true };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');

    // Simulate response based on mode
    setTimeout(() => {
      if (activeChat.isAI) {
        let aiResponse = "I can help you find that. Let me scan the marketplace...";
        const lowerInput = newMsg.text.toLowerCase();
        
        if (lowerInput.includes('physics') || lowerInput.includes('book')) {
          aiResponse = "I found 2 Physics books! David M. is selling 'Intro to Algorithms' for ₹600 (Fair Price), but Sarah K. has 'Physics for Scientists' for ₹550 (Great Deal). Who would you like to connect with?";
        } else if (lowerInput.includes('david')) {
           setActiveChat({ name: 'David M.', isAI: false, isOpen: true });
           return;
        } else if (lowerInput.includes('sarah')) {
           setActiveChat({ name: 'Sarah K.', isAI: false, isOpen: true });
           return;
        } else if (lowerInput.includes('headphones') || lowerInput.includes('sony')) {
          aiResponse = "Emma R. is selling a pair of Sony WH-1000XM4s for ₹11,000. It's marked as a 'Great Deal'. Shall I send her a message on your behalf?";
        } else if (lowerInput.includes('yes') || lowerInput.includes('sure')) {
          setActiveChat({ name: 'Emma R.', isAI: false, isOpen: true });
          return;
        }
        
        setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'AI', text: aiResponse, isMe: false }]);
      } else {
        // Peer chat simulation
        const replies = [
          "Yes, it's still available!",
          "Are you on campus today?",
          "Sure, we can meet at the library.",
          "I can do that price."
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        setMessages(prev => [...prev, { id: Date.now() + 1, sender: activeChat.name, text: randomReply, isMe: false }]);
      }
    }, 1000);
  };

  const closeChat = () => {
    setActiveChat({ ...activeChat, isOpen: false });
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100 }}>
      <AnimatePresence>
        {activeChat.isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass"
            style={{ 
              width: '350px', 
              height: '450px', 
              marginBottom: '16px', 
              borderRadius: 'var(--radius)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: '16px', 
              background: activeChat.isAI ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1))' : 'rgba(255, 255, 255, 0.05)', 
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div className="flex items-center gap-2">
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: activeChat.isAI ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {activeChat.isAI ? <Bot size={18} color="white" /> : <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{activeChat.name.charAt(0)}</span>}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {activeChat.name} {activeChat.isAI && <Sparkles size={12} color="var(--accent-primary)" />}
                  </h4>
                  <span style={{ fontSize: '11px', color: activeChat.isAI ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                    {activeChat.isAI ? 'Always Online' : 'Online'}
                  </span>
                </div>
              </div>
              <button className="btn-icon" onClick={closeChat}>
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ 
                  alignSelf: msg.isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '85%'
                }}>
                  <div style={{ 
                    background: msg.isMe ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' : 'rgba(255, 255, 255, 0.05)', 
                    padding: '10px 14px', 
                    borderRadius: '16px',
                    borderBottomRightRadius: msg.isMe ? '4px' : '16px',
                    borderBottomLeftRadius: msg.isMe ? '16px' : '4px',
                    fontSize: '13px',
                    lineHeight: '1.4',
                    color: msg.isMe ? 'white' : 'var(--text-main)',
                    boxShadow: 'var(--shadow-sm)',
                    border: msg.isMe ? 'none' : '1px solid var(--border)'
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '16px', borderTop: '1px solid var(--border)', background: 'rgba(255, 255, 255, 0.02)' }}>
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={activeChat.isAI ? "Ask AI to find items..." : "Type a message..."} 
                  style={{ 
                    flex: 1, 
                    padding: '10px 14px', 
                    borderRadius: '20px', 
                    border: '1px solid var(--border)', 
                    background: 'rgba(0,0,0,0.3)',
                    color: 'white',
                    outline: 'none',
                    fontFamily: 'inherit',
                    fontSize: '13px',
                    transition: 'border-color 0.2s'
                  }} 
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                />
                <button type="submit" className="btn-icon" style={{ background: 'var(--accent-primary)', color: 'white' }}>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!activeChat.isOpen && (
        <motion.button 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAIClick}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 8px 24px var(--accent-glow)',
            border: 'none',
            cursor: 'pointer',
            marginLeft: 'auto'
          }}
        >
          <Sparkles size={24} />
        </motion.button>
      )}
    </div>
  );
}
