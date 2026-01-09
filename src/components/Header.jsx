import React from 'react';
import { Gamepad2, Search, User, Menu } from 'lucide-react';

const Header = ({ onNavigate }) => {
    return (
        <header className="glass" style={{ margin: '1rem', padding: '1rem 2rem', position: 'sticky', top: '1rem', zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => onNavigate('home')}>
                <img src="/assets/logo.png" alt="BIMZ STORE Logo" style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '1px' }}>
                    BIMZ<span className="gradient-text"> STORE</span>
                </h1>
            </div>
            <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <ul className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
                    <li><a href="#" className="text-secondary" style={{ fontWeight: 500 }} onClick={() => onNavigate('home')}>Home</a></li>
                    <li><a href="#" className="text-secondary" style={{ fontWeight: 500 }} onClick={() => onNavigate('tracking')}>Track Order</a></li>
                    <li><a href="#" className="text-secondary" style={{ fontWeight: 500 }}>Contact</a></li>
                </ul>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.5rem' }}><Search size={20} /></button>
                    <button className="btn btn-green" style={{ padding: '0.5rem 1rem' }}>
                        <User size={20} />
                        <span style={{ marginLeft: '0.25rem' }}>Login</span>
                    </button>
                    <button className="mobile-menu" style={{ display: 'none', background: 'transparent', border: 'none', color: 'white' }}><Menu size={24} /></button>
                </div>
            </nav>
            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu { display: block !important; }
        }
      `}</style>
        </header>
    );
};

export default Header;
