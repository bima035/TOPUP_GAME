import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, Zap } from 'lucide-react';
import { GAMES } from '../data';

const FlashSale = ({ onSelectGame }) => {
    const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 12 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.s > 0) return { ...prev, s: prev.s - 1 };
                if (prev.m > 0) return { ...prev, m: 59, s: 59 };
                if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const flashItems = [
        { id: 'ml1', gameId: 'mlbb', name: '86 Diamonds', game: 'Mobile Legends', price: 'Rp 15.000', oldPrice: 'Rp 20.000', discount: '25%', image: 'assets/mlbb-banner.png' },
        { id: 'ff1', gameId: 'ff', name: '70 Diamonds', game: 'Free Fire', price: 'Rp 8.000', oldPrice: 'Rp 10.000', discount: '20%', image: 'assets/ff-card.png' },
        { id: 'gi1', gameId: 'genshin', name: '60 Crystals', game: 'Genshin Impact', price: 'Rp 12.000', oldPrice: 'Rp 16.000', discount: '25%', image: 'assets/genshin-card.png' },
        { id: 'pb1', gameId: 'pubg', name: '60 UC', game: 'PUBG Mobile', price: 'Rp 10.000', oldPrice: 'Rp 14.500', discount: '30%', image: 'assets/pubg-card.png' },
    ];

    return (
        <section className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="section-title" style={{ margin: 0 }}>
                        <Zap color="#ffcc00" fill="#ffcc00" />
                        <span>Flash Sale</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#ff3b3b', padding: '0.4rem 0.8rem', borderRadius: '8px', fontWeight: 700 }}>
                        <Timer size={16} />
                        <span>{String(timeLeft.h).padStart(2, '0')}:{String(timeLeft.m).padStart(2, '0')}:{String(timeLeft.s).padStart(2, '0')}</span>
                    </div>
                </div>
                <a href="#" style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem' }}>Lihat Semua</a>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {flashItems.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass"
                        style={{ minWidth: '240px', padding: '1rem', position: 'relative', cursor: 'pointer' }}
                        onClick={() => onSelectGame(GAMES.find(g => g.id === item.gameId))}
                    >
                        <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'linear-gradient(135deg, #ff3b3b, #ff8c00)', padding: '0.25rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, zIndex: 1 }}>{item.discount} OFF</div>
                        <img src={item.image} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem' }} />
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{item.game}</p>
                        <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>{item.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>{item.price}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>{item.oldPrice}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FlashSale;
