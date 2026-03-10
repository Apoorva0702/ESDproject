import React from 'react';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';
import { clearLocalAuth } from '../../utils/auth';
import { doLogout } from '../../api/api';

export default function Dashboard() {
  const nav = useNavigate();

  function logout() {
    clearLocalAuth();
    doLogout().finally(() => nav('/login'));
  }

  return (
    <div className="dash-root">
      <header className="dash-top">
        <div className="brand">
          <img src="/logo.png" alt="IIITB Logo" className="brand-logo" />
          <span>Placement Portal</span>
        </div>
      </header>

      <main className="dash-main">
        <section className="intro-card">
          <h2>Welcome, Outreach Team</h2>
          <p>Manage placement offers — add, update or view all offers.</p>
        </section>

        <section className="tiles">
          <div className="tile" onClick={() => nav('/add-offer')}>
            <h3>Add Offer</h3>
            <p>Create a new placement opportunity.</p>
          </div>

          <div className="tile" onClick={() => nav('/view-offers')}>
            <h3>Update Offers</h3>
            <p>Browse all offers in the system.</p>
          </div>

          <div className="tile" onClick={() => nav('/view-offers')}>
            <h3>Search Offers</h3>
            <p>Search & filter placement offers.</p>
          </div>

          <div className="tile logout-tile" onClick={logout}>
            <h3>Logout</h3>
            <p>Sign out of the portal safely.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
