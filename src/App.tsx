import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';

// Service Pages
import Health from './pages/services/Health';
import Social from './pages/services/Social';
import RealEstate from './pages/services/RealEstate';
import Cars from './pages/services/Cars';
import Education from './pages/services/Education';
import Tourism from './pages/services/Tourism';

function App() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <div className="min-h-screen bg-white">
      {!isDashboard && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Register />} />
          <Route path="/contato" element={<Contact />} />

          {/* Service Pages */}
          <Route path="/saude" element={<Health />} />
          <Route path="/social" element={<Social />} />
          <Route path="/imovel" element={<RealEstate />} />
          <Route path="/carros" element={<Cars />} />
          <Route path="/educacao" element={<Education />} />
          <Route path="/turismo" element={<Tourism />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      {!isDashboard && <Footer />}
    </div>
  );
}

export default App;