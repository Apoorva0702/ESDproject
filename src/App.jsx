import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import AddOffer from './components/AddOffer/AddOffer';
import UpdateOffer from './components/UpdateOffer/UpdateOffer';
import ViewOffers from './components/ViewOffers/ViewOffers';
import AccessDenied from './components/AccessDenied/AccessDenied';
import { refreshAuth, isOutreachLocal } from './utils/auth';

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem('email');
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  if (!isOutreachLocal()) {
    return <Navigate to="/access-denied" replace />;
  }
  return children;
}

export default function App() {
  const [loading, setLoading] = React.useState(true);
  useEffect(() => { refreshAuth().then(() => { setLoading(false); }); }, []);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/access-denied" element={<AccessDenied />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/add-offer" element={<ProtectedRoute><AddOffer /></ProtectedRoute>} />
      <Route path="/update-offer/:id" element={<ProtectedRoute><UpdateOffer /></ProtectedRoute>} />
      <Route path="/view-offers" element={<ProtectedRoute><ViewOffers /></ProtectedRoute>} />
    </Routes>
  );
}
