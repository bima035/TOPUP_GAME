import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, CreditCard, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { PAYMENT_METHODS } from '../data';

const TopUpFlow = ({ game, onBack }) => {
    const [step, setStep] = useState(1);
    const [userId, setUserId] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState(null);

    const handleNext = () => {
        if (step < 4) setStep(step + 1);
    };

    const isNextDisabled = () => {
        if (step === 1) return userId.length < 5;
        if (step === 2) return !selectedProduct;
        if (step === 3) return !selectedPayment;
        return false;
    };

    return (
        <div className="container" style={{ paddingBottom: '6rem' }}>
            <button
                onClick={onBack}
                className="btn btn-outline"
                style={{ marginBottom: '2rem', gap: '0.5rem' }}
            >
                <ArrowLeft size={18} /> Kembali
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
                {/* Left Side: Form Steps */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Step 1: User ID */}
                    <div className={`glass ${step === 1 ? 'neon-border' : ''}`} style={{ padding: '1.5rem', opacity: step >= 1 ? 1 : 0.5 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-cyan)', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>1</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>ID Pemain</h3>
                        </div>
                        {step === 1 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div style={{ position: 'relative' }}>
                                    <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        placeholder="Masukkan User ID (e.g. 12345678)"
                                        value={userId}
                                        onChange={(e) => setUserId(e.target.value)}
                                        style={{
                                            width: '100%',
                                            padding: '1rem 1rem 1rem 3rem',
                                            background: 'rgba(0,0,0,0.2)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '12px',
                                            color: 'white',
                                            fontSize: '1rem'
                                        }}
                                    />
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>Untuk menemukan ID Anda, klik pada ikon profil. ID terletak di bawah nama pengguna Anda.</p>
                            </motion.div>
                        )}
                        {step > 1 && <p style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>ID: {userId}</p>}
                    </div>

                    {/* Step 2: Product */}
                    <div className={`glass ${step === 2 ? 'neon-border' : ''}`} style={{ padding: '1.5rem', opacity: step >= 2 ? 1 : 0.5 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-purple)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>2</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pilih Nominal</h3>
                        </div>
                        {step === 2 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
                                {game.products.map(product => (
                                    <div
                                        key={product.id}
                                        onClick={() => setSelectedProduct(product)}
                                        style={{
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            border: `1px solid ${selectedProduct?.id === product.id ? 'var(--accent-purple)' : 'var(--glass-border)'}`,
                                            background: selectedProduct?.id === product.id ? 'rgba(125, 38, 255, 0.1)' : 'rgba(255,255,255,0.03)',
                                            cursor: 'pointer',
                                            transition: '0.2s'
                                        }}
                                    >
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{product.name}</div>
                                        <div style={{ color: 'var(--accent-cyan)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{product.price}</div>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                        {step > 2 && <p style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>{selectedProduct?.name}</p>}
                    </div>

                    {/* Step 3: Payment */}
                    <div className={`glass ${step === 3 ? 'neon-border' : ''}`} style={{ padding: '1.5rem', opacity: step >= 3 ? 1 : 0.5 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-pink)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>3</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pembayaran</h3>
                        </div>
                        {step === 3 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid" style={{ gridTemplateColumns: '1fr' }}>
                                {PAYMENT_METHODS.map(method => (
                                    <div
                                        key={method.id}
                                        onClick={() => setSelectedPayment(method)}
                                        style={{
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            border: `1px solid ${selectedPayment?.id === method.id ? 'var(--accent-pink)' : 'var(--glass-border)'}`,
                                            background: selectedPayment?.id === method.id ? 'rgba(255, 0, 200, 0.1)' : 'rgba(255,255,255,0.03)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <span style={{ fontWeight: 600 }}>{method.name}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instan</span>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                        {step > 3 && <p style={{ color: 'var(--accent-pink)', fontWeight: 600 }}>{selectedPayment?.name}</p>}
                    </div>

                    {step < 4 && (
                        <button
                            className="btn btn-primary"
                            style={{ padding: '1.25rem', fontSize: '1.1rem', opacity: isNextDisabled() ? 0.5 : 1, cursor: isNextDisabled() ? 'not-allowed' : 'pointer' }}
                            disabled={isNextDisabled()}
                            onClick={handleNext}
                        >
                            Lanjutkan Ke Tahap Berikutnya
                        </button>
                    )}

                    {step === 4 && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass neon-border" style={{ padding: '3rem', textAlign: 'center' }}>
                            <CheckCircle2 size={60} color="var(--accent-cyan)" style={{ marginBottom: '1.5rem' }} />
                            <h2 style={{ marginBottom: '1rem' }}>Pesanan Berhasil!</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Top up Anda sedang diproses. Silakan cek akun game Anda dalam 1-3 menit.</p>
                            <button className="btn btn-primary" onClick={onBack}>Selesai</button>
                        </motion.div>
                    )}
                </div>

                {/* Right Side: Order Summary */}
                <div style={{ position: 'sticky', top: '7rem', height: 'fit-content' }}>
                    <div className="glass" style={{ padding: '1.5rem', background: game.bg }}>
                        <img src={game.image} style={{ width: '100%', borderRadius: '12px', marginBottom: '1.5rem', height: '120px', objectFit: 'cover' }} />
                        <h3 style={{ marginBottom: '0.5rem' }}>{game.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                            Proses instan 24 jam. Masukkan ID Anda dengan benar.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Item</span>
                                <span>{selectedProduct?.name || '-'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Metode Bayar</span>
                                <span>{selectedPayment?.name || '-'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', fontWeight: 700, marginTop: '1rem' }}>
                                <span>Total</span>
                                <span className="gradient-text">{selectedProduct?.price || 'Rp 0'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 992px) {
          div[style*="grid-template-columns: minmax(0, 2fr)"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="position: sticky"] {
            position: relative !important;
            top: 0 !important;
          }
        }
      `}</style>
        </div>
    );
};

export default TopUpFlow;
