import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FlashSale from './components/FlashSale';
import GameGrid from './components/GameGrid';
import TopUpFlow from './components/TopUpFlow';
import OrderTracking from './components/OrderTracking';
import Footer from './components/Footer';
import { GAMES } from './data';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

function App() {
    const [selectedGame, setSelectedGame] = useState(null);
    const [currentView, setCurrentView] = useState('home'); // 'home' or 'tracking'
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [selectedGame, currentView]);

    const filteredGames = GAMES.filter(game =>
        game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.publisher.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleNavigate = (view) => {
        setCurrentView(view);
        setSelectedGame(null);
    };

    return (
        <div className="app-container">
            <Header onNavigate={handleNavigate} />
            <main>
                <AnimatePresence mode="wait">
                    {currentView === 'tracking' ? (
                        <motion.div key="tracking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                            <OrderTracking onBack={() => setCurrentView('home')} />
                        </motion.div>
                    ) : !selectedGame ? (
                        <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <Hero onSearch={setSearchQuery} />
                            <FlashSale onSelectGame={setSelectedGame} />
                            <GameGrid games={filteredGames} onSelectGame={setSelectedGame} />
                        </motion.div>
                    ) : (
                        <motion.div key="topup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ marginTop: '4rem' }}>
                            <TopUpFlow game={selectedGame} onBack={() => setSelectedGame(null)} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
            <style>{`
        .app-container { min-height: 100vh; display: flex; flex-direction: column; }
        main { flex: 1; }
      `}</style>
        </div>
    );
}

export default App;
