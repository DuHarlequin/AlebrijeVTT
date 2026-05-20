import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Sword, Users, Mail, Info } from 'lucide-react';

function Navbar() {
  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '70px',
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 40px',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ fontFamily: 'var(--font-fantasy)', fontSize: '28px', color: 'var(--accent-gold)', fontWeight: 'bold', textShadow: '0 0 15px var(--accent-gold-glow)' }}>
          AlebrijeVTT
        </div>
      </Link>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <Link to="/about" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', transition: 'color 0.2s' }}>
          <Info size={18} /> Sobre Nosotros
        </Link>
        <Link to="/community" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', transition: 'color 0.2s' }}>
          <Users size={18} /> Comunidad
        </Link>
        <Link to="/contact" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', transition: 'color 0.2s' }}>
          <Mail size={18} /> Contáctame
        </Link>
        
        <div style={{ width: '1px', height: '30px', background: 'var(--bg-panel-border)' }}></div>
        
        <Link to="/play" style={{
          background: 'linear-gradient(45deg, #d4af37, #b08d28)',
          color: '#000',
          padding: '10px 25px',
          borderRadius: '30px',
          textDecoration: 'none',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)',
          transition: 'transform 0.2s'
        }}>
          <Sword size={18} /> Jugar Ahora
        </Link>
      </div>
    </nav>
  );
}

export function Layout() {
  return (
    <div style={{ minHeight: '100vh', width: '100%', position: 'relative', overflowY: 'auto' }}>
      <Navbar />
      <div style={{ paddingTop: '70px', minHeight: 'calc(100vh - 70px)' }}>
        <Outlet />
      </div>
    </div>
  );
}
