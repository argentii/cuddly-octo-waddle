import { Link } from 'react-router-dom';
import { Users, Clock, ArrowRight } from 'lucide-react';

// Mock Data
export const MOCK_BARS = [
  {
    id: '1',
    name: "The Rusty Anchor",
    description: "Cozy waterfront dive with cheap beers and a great jukebox.",
    status: "lively",
    statusText: "Getting Lively",
    updatedAt: "10 mins ago",
    tags: ["Dive Bar", "Patio", "Pool Tables"]
  },
  {
    id: '2',
    name: "Neon Nights Arcade",
    description: "Retro arcade games mixed with craft cocktails.",
    status: "packed",
    statusText: "Packed",
    updatedAt: "Just now",
    tags: ["Arcade", "Cocktails", "Loud"]
  },
  {
    id: '3',
    name: "Whispering Pines Lounge",
    description: "Upscale speakeasy hidden behind a bookstore. Strict dress code.",
    status: "quiet",
    statusText: "Quiet",
    updatedAt: "1 hour ago",
    tags: ["Speakeasy", "Mixology", "Intimate"]
  }
];

const getStatusColor = (status: string) => {
  switch(status) {
    case 'quiet': return 'var(--status-quiet)';
    case 'lively': return 'var(--status-lively)';
    case 'packed': return 'var(--status-packed)';
    default: return 'var(--text-muted)';
  }
};

export default function Home() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Discover Bars</h1>
        <p className="page-subtitle">Find the best spots in town right now.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {MOCK_BARS.map((bar) => (
          <Link to={`/bar/${bar.id}`} key={bar.id} style={{ textDecoration: 'none' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{bar.name}</h3>
                
                {/* Status Indicator */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.35rem',
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: getStatusColor(bar.status),
                    boxShadow: `0 0 10px ${getStatusColor(bar.status)}`
                  }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: getStatusColor(bar.status) }}>
                    {bar.statusText}
                  </span>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.4 }}>
                {bar.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {bar.tags.map(tag => (
                  <span key={tag} className="badge" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <Clock size={14} />
                  <span>Updated {bar.updatedAt}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: 600 }}>
                  <span>View Details</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
