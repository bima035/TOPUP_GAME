import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const GameGrid = ({ onSelectGame, games }) => {
    return (
        <section className="container" style={{ paddingBottom: '6rem' }}>
            <div className="section-title">
                <Flame color="var(--accent-pink)" />
                <span>Game Terpopuler</span>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                {games.map((game, index) => (
                    <motion.div key={game.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="glass glass-hover" style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }} onClick={() => onSelectGame(game)}>
                        <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                            <img src={game.image} alt={game.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '1rem' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>{game.publisher}</span>
                            </div>
                        </div>
                        <div style={{ padding: '1.25rem' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>{game.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Top up murah & instan</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default GameGrid;
