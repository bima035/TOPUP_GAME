import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Zap, Search } from 'lucide-react';

const Hero = ({ onSearch }) => {
    return (
        <section className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(125, 38, 255, 0.1)', padding: '0.5rem 1rem', borderRadius: '20px', marginBottom: '1.5rem', border: '1px solid rgba(125, 38, 255, 0.2)' }}>
                    <TrendingUp size={16} className="gradient-text" />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Top Up Tercepat di Indonesia</span>
                </div>
                <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>
                    Top Up Game Favoritmu <br />
                    <span className="gradient-text">Tanpa Ribet!</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                    Dapatkan Diamond, Genesis Crystal, dan UC dengan harga termurah. Proses kilat, pembayaran aman, dan CS 24/7.
                </p>
                <div style={{ maxWidth: '600px', margin: '0 auto 3rem', position: 'relative' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="text" placeholder="Cari game favoritmu..." onChange={(e) => onSearch(e.target.value)} style={{ width: '100%', padding: '1.25rem 1.25rem 1.25rem 3.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '16px', color: 'white', fontSize: '1rem', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Zap size={24} color="var(--accent-cyan)" /><span style={{ fontWeight: 500 }}>Proses Instan</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><ShieldCheck size={24} color="var(--accent-purple)" /><span style={{ fontWeight: 500 }}>100% Aman</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><div style={{ display: 'flex', color: '#ffd700' }}>★★★★★</div><span style={{ fontWeight: 500 }}>4.9/5 Rating</span></div>
                </div>
            </motion.div>
            <style>{`
        @media (max-width: 768px) { h2 { font-size: 2.25rem !important; } }
      `}</style>
        </section>
    );
};

export default Hero;
