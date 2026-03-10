import React, { useEffect, useState } from 'react';
import './ViewOffers.css';
import { getAllOffers, getOfferById } from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function ViewOffers() {
  const [offers, setOffers] = useState([]); const [q, setQ] = useState(''); const [filtered, setFiltered] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const nav = useNavigate();
  const [layout, setLayout] = useState('grid');
  useEffect(() => { getAllOffers().then(r => r.ok ? r.json() : []).then(d => { setOffers(Array.isArray(d) ? d : []); setFiltered(Array.isArray(d) ? d : []); }).catch(() => { setOffers([]); setFiltered([]); }); }, []);
  useEffect(() => {
    const lq = q.trim().toLowerCase();

    // Client-side filtering
    if (!lq) {
      setFiltered(offers);
      setErrorMsg('');
      return;
    }

    const filteredLocal = offers.filter(o => {
      const id = (o.id || o.placementId || '').toString();
      const company = (o.companyName || o.organization || o.organisation || '').toLowerCase();
      const profile = (o.profileDescription || o.profile || o.description || '').toLowerCase();
      // Fix: use domainNames/specialisationNames arrays
      const domain = (o.domainNames || []).join(' ').toLowerCase();
      const spec = (o.specialisationNames || []).join(' ').toLowerCase();

      return id.includes(lq) || company.includes(lq) || profile.includes(lq) || domain.includes(lq) || spec.includes(lq);
    });

    setFiltered(filteredLocal);

    // Backend ID check (Debounced)
    // Only check if query looks like a number and we didn't find it locally (or even if we did, to be safe, but mostly for the error msg)
    // Actually, user wants "if it's invalid it shows the error message". 
    // If it's NOT in local list, it might be invalid.

    if (/^\d+$/.test(lq)) {
      const timer = setTimeout(() => {
        getOfferById(lq).then(async res => {
          if (!res.ok) {
            const text = await res.text();
            setErrorMsg(text); // "no offer exists with that id"
            // If backend says 404, ensure filtered is empty (it likely is already if not found locally)
            setFiltered([]);
          } else {
            setErrorMsg('');
            // If found in backend but not local (e.g. pagination?), add it? 
            // For now, assume local list is complete source of truth for *display*, 
            // but backend is source of truth for *existence error*.
          }
        }).catch(() => {
          // Ignore network errors or handle generic
        });
      }, 500); // 500ms debounce
      return () => clearTimeout(timer);
    } else {
      setErrorMsg('');
    }

  }, [q, offers]);



  return (
    <div className="view-page">

      {/* Title */}
      <h2 className="view-title">Placement Offers</h2>

      {/* Centered search bar + back button */}
      <div className="center-controls">
        <input
          className="search-input"
          placeholder="Search..."
          value={q}
          onChange={e => { setQ(e.target.value); setErrorMsg(''); }}
        />
        <button className="btn ghost back-btn" onClick={() => nav('/dashboard')}>
          Back
        </button>
      </div>
      {errorMsg && <div className="error-msg" style={{ color: 'red', textAlign: 'center', marginTop: '10px' }}>{errorMsg}</div>}

      {/* Top-right Grid / List buttons */}
      <div className="top-right-toggle">
        <button
          className={`toggle-btn ${layout === 'grid' ? 'active' : ''}`}
          onClick={() => setLayout('grid')}
        >
          Grid
        </button>
        <button
          className={`toggle-btn ${layout === 'list' ? 'active' : ''}`}
          onClick={() => setLayout('list')}
        >
          List
        </button>
      </div>

      {/* Offer Cards */}
      <div className={layout === 'grid' ? 'offer-grid' : 'offer-list'}>
        {filtered.map((o, idx) => (
          <div className="offer-card" key={idx}>
            <div className="card-top">
              <h3>{o.companyName}</h3>
              <div className="card-actions">
                <button className="btn small" onClick={() => nav(`/update-offer/${o.id}`)}>
                  Edit
                </button>
              </div>
            </div>

            <div className="offer-details">
              <div className="detail-row"><strong>ID:</strong> {o.id}</div>
              <div className="detail-row"><strong>Profile:</strong> {o.profileDescription}</div>
              <div className="detail-row"><strong>Domain:</strong> {o.domainNames?.join(', ')}</div>
              <div className="detail-row"><strong>Specialisation:</strong> {o.specialisationNames?.join(', ')}</div>
              <div className="detail-row"><strong>Min Grade:</strong> {o.minGrade}</div>
              <div className="detail-row"><strong>Max Intake:</strong> {o.maxIntake}</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );

} 