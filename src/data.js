export const GAMES = [
    {
        id: 'mlbb',
        name: 'Mobile Legends',
        publisher: 'Moonton',
        image: '/assets/mlbb-banner.png',
        bg: 'linear-gradient(135deg, #00f2ff22, #7d26ff22)',
        products: [
            { id: 'ml1', name: '86 Diamonds', price: 'Rp 20.000' },
            { id: 'ml2', name: '172 Diamonds', price: 'Rp 40.000' },
            { id: 'ml3', name: '257 Diamonds', price: 'Rp 60.000' },
            { id: 'ml4', name: '706 Diamonds', price: 'Rp 160.000' },
        ]
    },
    {
        id: 'ff',
        name: 'Free Fire',
        publisher: 'Garena',
        image: '/assets/ff-card.png',
        bg: 'linear-gradient(135deg, #ff4d0022, #ffb70022)',
        products: [
            { id: 'ff1', name: '70 Diamonds', price: 'Rp 10.000' },
            { id: 'ff2', name: '140 Diamonds', price: 'Rp 20.000' },
            { id: 'ff3', name: '355 Diamonds', price: 'Rp 50.000' },
            { id: 'ff4', name: '720 Diamonds', price: 'Rp 100.000' },
        ]
    },
    {
        id: 'genshin',
        name: 'Genshin Impact',
        publisher: 'HoYoverse',
        image: '/assets/genshin-card.png',
        bg: 'linear-gradient(135deg, #00d2ff22, #3a7bd522)',
        products: [
            { id: 'gi1', name: '60 Genesis Crystals', price: 'Rp 16.000' },
            { id: 'gi2', name: '300 Genesis Crystals', price: 'Rp 79.000' },
            { id: 'gi3', name: '980 Genesis Crystals', price: 'Rp 249.000' },
            { id: 'gi4', name: '1980 Genesis Crystals', price: 'Rp 479.000' },
        ]
    },
    {
        id: 'pubg',
        name: 'PUBG Mobile',
        publisher: 'Tencent Games',
        image: '/assets/pubg-card.png',
        bg: 'linear-gradient(135deg, #ff990022, #33333322)',
        products: [
            { id: 'pb1', name: '60 Unknown Cash', price: 'Rp 14.500' },
            { id: 'pb2', name: '325 Unknown Cash', price: 'Rp 72.000' },
            { id: 'pb3', name: '660 Unknown Cash', price: 'Rp 145.000' },
            { id: 'pb4', name: '1800 Unknown Cash', price: 'Rp 365.000' },
        ]
    }
];

export const PAYMENT_METHODS = [
    { id: 'qris', name: 'QRIS', icon: 'QrCode' },
    { id: 'dana', name: 'DANA', icon: 'Wallet' },
    { id: 'gopay', name: 'GoPay', icon: 'Wallet' },
    { id: 'shopeepay', name: 'ShopeePay', icon: 'ShoppingBag' },
    { id: 'bank', name: 'Transfer Bank', icon: 'Building' }
];
