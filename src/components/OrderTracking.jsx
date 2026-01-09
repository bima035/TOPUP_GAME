import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const OrderTracking = ({ onBack }) => {
    const [invoice, setInvoice] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleTrack = () => {
        if (!invoice) return;
        setLoading(true);
        setTimeout(() => {
            setResult({
                id: invoice,
                game: 'Mobile Legends',
                item: '86 Diamonds',
                status: 'Success',
                date: new Date().toLocaleString(),
                method: 'QRIS'
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <section className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Lacak Pesanan</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Masukkan Invoice ID Anda untuk cek status transaksi</p>
            </div>
            <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Contoh: INV-20261001" value={invoice} onChange={(e) => setInvoice(e.target.value)} style={{ width: '100%', padding: '1.25rem 1.25rem 1.25rem 3.5rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: 'white', fontSize: '1rem' }} />
                    </div>
                    <button className="btn btn-primary" style={{ padding: '0 2rem' }} onClick={handleTrack} disabled={loading}>{loading ? 'Searching...' : 'Cek Status'}</button>
                </div>
            </div>
            {result && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass neon-border" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                        <div><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status Pesanan</p><h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>{result.status}</h3></div>
                        <CheckCircle size={40} color="var(--accent-cyan)" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Invoice ID</p><p style={{ fontWeight: 600 }}>{result.id}</p></div>
                        <div><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Game</p><p style={{ fontWeight: 600 }}>{result.game}</p></div>
                        <div><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Item</p><p style={{ fontWeight: 600 }}>{result.item}</p></div>
                        <div><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Waktu</p><p style={{ fontWeight: 600 }}>{result.date}</p></div>
                    </div>
                </motion.div>
            )}
            <div style={{ marginTop: '3rem', textAlign: 'center' }}><button onClick={onBack} className="btn btn-outline" style={{ gap: '0.5rem' }}>Kembali ke Beranda <ArrowRight size={18} /></button></div>
        </section>
    );
};

export default OrderTracking;
