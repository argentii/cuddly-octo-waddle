export default function AddBar() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Register Venue</h1>
        <p className="page-subtitle">Add your bar to BarTracker to reach new customers.</p>
      </div>

      <div className="card">
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
          
          <div>
            <label className="input-label">Bar Name</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. The Rusty Anchor"
            />
          </div>

          <div>
            <label className="input-label">Description</label>
            <textarea 
              className="input-field" 
              rows={3}
              placeholder="Tell people what makes your place special..."
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label className="input-label">Opening Time</label>
              <input type="time" className="input-field" defaultValue="16:00" />
            </div>
            <div>
              <label className="input-label">Closing Time</label>
              <input type="time" className="input-field" defaultValue="02:00" />
            </div>
          </div>

          <div>
            <label className="input-label">Amenities / Tags</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Patio, Pool Tables, Dive Bar (comma separated)"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}
