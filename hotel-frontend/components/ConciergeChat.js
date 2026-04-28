'use client';
import { useState, useRef, useEffect } from 'react';

const MOCK_RESPONSES = {
  breakfast: "Breakfast is served daily from 6:30 AM – 10:30 AM at The Orchid Restaurant on the ground floor. We offer both buffet and à la carte options.",
  checkout: "Standard check-out time is 11:00 AM. Late check-out until 2:00 PM is available for a small fee — just ask at the front desk!",
  checkin: "Standard check-in time is 3:00 PM. Early check-in from 11:00 AM is available subject to availability.",
  wifi: "Complimentary high-speed WiFi is available throughout the hotel. Network: 'Luminara_Guest'. No password needed — just enter your room number.",
  towels: "Of course! I've sent a request to Housekeeping. Fresh towels will be delivered to your room within 15 minutes.",
  pool: "Our rooftop pool is open daily from 7:00 AM to 10:00 PM. Towels and loungers are provided complimentary.",
  spa: "Serenity Spa is open from 8:00 AM to 9:00 PM. Would you like me to book a treatment? We offer massages, facials, and wellness packages.",
  restaurant: "The Orchid Restaurant is open for breakfast (6:30–10:30 AM), lunch (12–3 PM), and dinner (7–11 PM). Reservations recommended for dinner.",
  room_service: "Room service is available 24/7. You can order from our full menu. Typical delivery time is 20–30 minutes.",
  parking: "Complimentary valet parking is available for all hotel guests. Please contact the front desk to arrange.",
  gym: "Our fitness center is open 24/7 and equipped with cardio machines, free weights, and a yoga studio.",
  recommend: "I'd highly recommend the City Botanical Garden (5 min walk), The Ocean Grill restaurant nearby (excellent seafood), and the Central Arts Museum (10 min by taxi).",
};

function getResponse(message) {
  const msg = message.toLowerCase();
  if (msg.includes('breakfast')) return MOCK_RESPONSES.breakfast;
  if (msg.includes('check-out') || msg.includes('checkout')) return MOCK_RESPONSES.checkout;
  if (msg.includes('check-in') || msg.includes('checkin')) return MOCK_RESPONSES.checkin;
  if (msg.includes('wifi') || msg.includes('internet') || msg.includes('password')) return MOCK_RESPONSES.wifi;
  if (msg.includes('towel')) return MOCK_RESPONSES.towels;
  if (msg.includes('pool') || msg.includes('swim')) return MOCK_RESPONSES.pool;
  if (msg.includes('spa') || msg.includes('massage') || msg.includes('facial')) return MOCK_RESPONSES.spa;
  if (msg.includes('restaurant') || msg.includes('dinner') || msg.includes('lunch') || msg.includes('eat')) return MOCK_RESPONSES.restaurant;
  if (msg.includes('room service') || msg.includes('food') || msg.includes('order')) return MOCK_RESPONSES.room_service;
  if (msg.includes('park')) return MOCK_RESPONSES.parking;
  if (msg.includes('gym') || msg.includes('fitness') || msg.includes('workout')) return MOCK_RESPONSES.gym;
  if (msg.includes('recommend') || msg.includes('nearby') || msg.includes('visit') || msg.includes('places')) return MOCK_RESPONSES.recommend;
  return "Thank you for reaching out! I'm here to help with anything — room service, spa bookings, local recommendations, or hotel information. What can I do for you?";
}

const QUICK_ACTIONS = [
  { label: '🍳 Breakfast Hours', message: 'What time is breakfast?' },
  { label: '🛎️ Room Service', message: 'I\'d like to order room service.' },
  { label: '🌿 Spa Booking', message: 'I\'d like to book a spa treatment.' },
  { label: '📍 Local Tips', message: 'Can you recommend places to visit nearby?' },
  { label: '🏊 Pool Info', message: 'What are the pool hours?' },
  { label: '📶 WiFi', message: 'How do I connect to the hotel WiFi?' },
];

export default function ConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Good day! 👋 I'm **Velour**, your personal AI concierge at Luminara. I'm here to make your stay extraordinary. How may I assist you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;

    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Try real API first, fall back to mock
    try {
      const res = await fetch('http://localhost:5000/api/concierge/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      if (res.ok) {
        const data = await res.json();
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, { role: 'ai', text: data.response }]);
        }, 600);
        return;
      }
    } catch (_) {
      // Backend not running — use mock
    }

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'ai', text: getResponse(userMsg) }]);
    }, 800 + Math.random() * 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderFormattedText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="concierge-btn"
        title="AI Concierge"
      >
        {isOpen ? '✕' : '🛎️'}
        {!isOpen && <span className="concierge-pulse"></span>}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="chat-panel">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-avatar">V</div>
            <div>
              <div className="chat-name">Velour AI</div>
              <div className="chat-status">● Online — Luminara Concierge</div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chat-close">✕</button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                {msg.role === 'ai' && <div className="msg-avatar">V</div>}
                <div className="msg-bubble">
                  {renderFormattedText(msg.text)}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-msg ai">
                <div className="msg-avatar">V</div>
                <div className="msg-bubble typing-bubble">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 2 && (
            <div className="quick-actions">
              <p className="quick-label">Quick actions</p>
              <div className="quick-grid">
                {QUICK_ACTIONS.map((a, i) => (
                  <button key={i} onClick={() => sendMessage(a.message)} className="quick-btn">
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="chat-input-row">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="chat-input"
            />
            <button onClick={() => sendMessage()} className="chat-send" disabled={!input.trim()}>
              ➤
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .concierge-btn {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-dark));
          color: white;
          font-size: 1.6rem;
          box-shadow: 0 8px 32px rgba(201,169,110,0.5);
          z-index: 9000;
          border: none;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .concierge-btn:hover { transform: scale(1.08); box-shadow: 0 12px 40px rgba(201,169,110,0.6); }
        .concierge-pulse {
          position: absolute;
          top: -2px; right: -2px;
          width: 14px; height: 14px;
          background: #2ecc71;
          border-radius: 50%;
          border: 2px solid white;
        }

        .chat-panel {
          position: fixed;
          bottom: 6rem;
          right: 2rem;
          width: 380px;
          max-height: 600px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: 0 24px 80px rgba(0,0,0,0.2);
          z-index: 8999;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .chat-header {
          background: linear-gradient(135deg, var(--navy), var(--navy-light));
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .chat-avatar {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-dark));
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; color: white; font-size: 1.1rem;
          flex-shrink: 0;
        }
        .chat-name { color: white; font-weight: 600; font-size: 0.95rem; }
        .chat-status { color: rgba(255,255,255,0.6); font-size: 0.72rem; }
        .chat-close { margin-left: auto; color: rgba(255,255,255,0.6); font-size: 1rem; cursor: pointer; background: none; border: none; }
        .chat-close:hover { color: white; }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          max-height: 320px;
          background: #f8f6f2;
        }
        .chat-msg { display: flex; gap: 0.6rem; align-items: flex-end; }
        .chat-msg.user { flex-direction: row-reverse; }
        .msg-avatar {
          width: 28px; height: 28px; border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-dark));
          color: white; font-size: 0.7rem; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .msg-bubble {
          padding: 0.7rem 1rem;
          border-radius: 16px;
          font-size: 0.88rem;
          line-height: 1.6;
          max-width: 80%;
        }
        .ai .msg-bubble {
          background: white;
          color: var(--gray-800);
          border-bottom-left-radius: 4px;
          box-shadow: var(--shadow-sm);
        }
        .user .msg-bubble {
          background: linear-gradient(135deg, var(--navy), var(--navy-light));
          color: white;
          border-bottom-right-radius: 4px;
        }
        .typing-bubble {
          display: flex; gap: 4px; align-items: center; padding: 0.75rem 1rem;
        }
        .typing-bubble span {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--gold);
          animation: bounce 1.2s infinite;
        }
        .typing-bubble span:nth-child(2) { animation-delay: 0.2s; }
        .typing-bubble span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }

        .quick-actions {
          padding: 0.75rem 1.25rem;
          border-top: 1px solid var(--gray-200);
          background: white;
        }
        .quick-label { font-size: 0.7rem; color: var(--gray-400); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .quick-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.4rem; }
        .quick-btn {
          font-size: 0.72rem; padding: 0.45rem 0.6rem;
          background: var(--gray-100); border-radius: var(--radius-sm);
          color: var(--gray-800); border: 1px solid var(--gray-200);
          cursor: pointer; transition: var(--transition); text-align: left;
        }
        .quick-btn:hover { background: var(--cream-dark); border-color: var(--gold-light); color: var(--navy); }

        .chat-input-row {
          display: flex; gap: 0.5rem;
          padding: 1rem 1.25rem;
          background: white;
          border-top: 1px solid var(--gray-200);
        }
        .chat-input {
          flex: 1; padding: 0.65rem 1rem;
          border: 1.5px solid var(--gray-200); border-radius: 100px;
          font-size: 0.88rem; outline: none;
          transition: var(--transition);
        }
        .chat-input:focus { border-color: var(--gold); }
        .chat-send {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-dark));
          color: white; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem; transition: var(--transition); flex-shrink: 0;
        }
        .chat-send:hover:not(:disabled) { transform: scale(1.08); }
        .chat-send:disabled { opacity: 0.4; cursor: not-allowed; }

        @media (max-width: 480px) {
          .chat-panel { right: 1rem; left: 1rem; width: auto; bottom: 5rem; }
          .concierge-btn { bottom: 1.5rem; right: 1.5rem; }
        }
      `}</style>
    </>
  );
}
