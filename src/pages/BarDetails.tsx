import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, MessageSquare, Flame } from 'lucide-react';
import { MOCK_BARS } from './Home';

// Mock discussion data
const MOCK_MESSAGES = [
  { id: 1, user: "NightOwl99", text: "Line is around the block right now. Cover is $10.", time: "10 mins ago" },
  { id: 2, user: "DrinksFan", text: "They just tapped a new IPA, highly recommend!", time: "45 mins ago" },
  { id: 3, user: "SarahJ", text: "Is the patio dog friendly?", time: "2 hours ago" },
];

export default function BarDetails() {
  const { id } = useParams();
  const bar = MOCK_BARS.find(b => b.id === id);
  
  const [activeTab, setActiveTab] = useState<'status' | 'chat'>('status');
  const [selectedRating, setSelectedRating] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  if (!bar) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Bar not found.</div>;
  }

  const handleRate = (rating: string) => {
    setSelectedRating(rating);
    // In a real app, this would submit the rating to the backend
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Header Navigation */}
      <div style={{ padding: '1.5rem 0 1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
          <ArrowLeft size={24} />
        </Link>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{bar.name}</h1>
      </div>

      {/* Hero Section */}
      <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-tertiary)' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.5, marginBottom: '1rem' }}>
          {bar.description}
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <MapPin size={16} /> Downtown
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Clock size={16} /> Open until 2AM
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        backgroundColor: 'rgba(0,0,0,0.2)', 
        padding: '0.25rem', 
        borderRadius: 'var(--radius-lg)',
        marginBottom: '1.5rem'
      }}>
        <button 
          onClick={() => setActiveTab('status')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            backgroundColor: activeTab === 'status' ? 'var(--bg-secondary)' : 'transparent',
            color: activeTab === 'status' ? 'var(--text-primary)' : 'var(--text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--transition-fast)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Flame size={18} /><span>Live Status</span>
          </div>
        </button>
        <button 
          onClick={() => setActiveTab('chat')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            backgroundColor: activeTab === 'chat' ? 'var(--bg-secondary)' : 'transparent',
            color: activeTab === 'chat' ? 'var(--text-primary)' : 'var(--text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--transition-fast)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <MessageSquare size={18} /><span>Community Chat</span>
          </div>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'status' ? (
        <div className="animate-fade-in">
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>How busy is it right now?</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', marginBottom: '2rem' }}>
            <button 
              className={`btn ${selectedRating === 'quiet' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleRate('quiet')}
              style={{ justifyContent: 'flex-start', padding: '1rem 1.5rem', backgroundColor: selectedRating === 'quiet' ? 'var(--status-quiet)' : undefined }}
            >
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--status-quiet)', marginRight: '0.5rem' }} />
              Quiet (Plenty of tables)
            </button>
            <button 
              className={`btn ${selectedRating === 'lively' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleRate('lively')}
              style={{ justifyContent: 'flex-start', padding: '1rem 1.5rem', backgroundColor: selectedRating === 'lively' ? 'var(--status-lively)' : undefined }}
            >
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--status-lively)', marginRight: '0.5rem' }} />
              Getting Lively (Good vibe)
            </button>
            <button 
              className={`btn ${selectedRating === 'packed' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleRate('packed')}
              style={{ justifyContent: 'flex-start', padding: '1rem 1.5rem', backgroundColor: selectedRating === 'packed' ? 'var(--status-packed)' : undefined }}
            >
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--status-packed)', marginRight: '0.5rem' }} />
              Packed (Line outside / Standing)
            </button>
          </div>

          <div className="card">
            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Activity Timeline (Last 2 hours)</h4>
            {/* Mock Timeline visual */}
            <div style={{ display: 'flex', height: '60px', alignItems: 'flex-end', gap: '4px', paddingTop: '1rem' }}>
              {[20, 30, 25, 40, 60, 80, 85, 90, 95, 100].map((height, i) => (
                <div key={i} style={{
                  flex: 1,
                  height: `${height}%`,
                  backgroundColor: height > 80 ? 'var(--status-packed)' : height > 50 ? 'var(--status-lively)' : 'var(--status-quiet)',
                  borderTopLeftRadius: '4px',
                  borderTopRightRadius: '4px',
                  opacity: 0.7 + (i * 0.03) // fade out older ones slightly
                }} />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>
              <span>2 hours ago</span>
              <span>Now</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          {/* Chat Messages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            {MOCK_MESSAGES.map(msg => (
              <div key={msg.id} style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>@{msg.user}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                </div>
                <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{msg.text}</p>
              </div>
            ))}
          </div>

          {/* New Message Input */}
          <div style={{ position: 'sticky', bottom: '5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Ask a question or post an update..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button className="btn btn-primary" style={{ padding: '0 1.5rem' }}>Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
