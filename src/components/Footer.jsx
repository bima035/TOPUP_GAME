import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="glass" style={{ margin: '4rem 1rem 1rem', padding: '4rem 2rem 2rem', borderRadius: '24px 24px 16px 16px' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <img src="/assets/logo.png" alt="BIMZ STORE Logo" style={{ width: '32px', height: '32px', borderRadius: '6px' }} />
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                            BIMZ<span className="gradient-text"> STORE</span>
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                        Penyedia layanan top up game termurah, tercepat, dan terpercaya di Indonesia.
                        Tersedia 24 jam untuk melayani kebutuhan gaming Anda.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                            <a key={i} href="#" style={{ background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '10px', color: 'var(--text-secondary)' }}>
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '1.5rem' }}>Menu Cepat</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <li><a href="#">Beranda</a></li>
                        <li><a href="#">Semua Game</a></li>
                        <li><a href="#">Lacak Pesanan</a></li>
                        <li><a href="#">Syarat & Ketentuan</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '1.5rem' }}>Kontak Kami</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Mail size={18} color="var(--accent-cyan)" />
                            <span>support@topupgame.com</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Phone size={18} color="var(--accent-purple)" />
                            <span>+62 812 3456 7890</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                <p>&copy; 2026 BIMZ STORE. All rights reserved. Managed by Google Gemini Antigravity.</p>
            </div>
        </footer>
    );
};

export default Footer;
