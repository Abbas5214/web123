import React, { useState } from 'react';
import { ShoppingBag, X, CheckCircle } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Glow Reveal Serum',
        price: 3500,
        promo: '20% OFF',
        image: '/src/assets/serum.png',
        originalPrice: 4200,
    },
    {
        id: 2,
        name: 'Velvet Silk Night Cream',
        price: 2800,
        promo: 'Bestseller',
        image: '/src/assets/cream.png',
        originalPrice: 3500,
    }
];

function App() {
    const [cart, setCart] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'card'
    const [orderConfirmed, setOrderConfirmed] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleBuyClick = (product) => {
        setSelectedProduct(product);
        setOrderConfirmed(false);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => {
            setSelectedProduct(null);
            setOrderConfirmed(false);
            setPaymentMethod('cod');
            setFormData({ name: '', address: '', phone: '', cardNumber: '', expiry: '', cvv: '' });
        }, 300);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckoutSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend.
        setOrderConfirmed(true);
        setCart(prev => [...prev, selectedProduct]);
    };

    return (
        <div className="app-container">
            {/* Header */}
            <header className="glass-header">
                <div className="logo">Lipa Pochi</div>
                <nav>
                    <a href="#home">Home</a>
                    <a href="#collection">Collection</a>
                    <a href="#about">About</a>
                </nav>
                <div className="cart-icon" onClick={() => alert('Cart functionality coming soon!')}>
                    <ShoppingBag size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                    Cart ({cart.length})
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section id="home" className="hero-section">
                    <div className="hero-content">
                        <h1>Unveil Your <span className="highlight">True Glamour</span></h1>
                        <p>Experience the magic of premium cosmetics. Designed for the modern woman who deserves to shine every single day.</p>
                        <button className="cta-button" onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })}>
                            Explore Collection
                        </button>
                    </div>
                </section>

                {/* Product Collection */}
                <section id="collection" className="products-section">
                    <h2 className="section-title">Signature Products</h2>
                    <div className="product-grid">
                        {products.map(product => (
                            <div key={product.id} className="product-card">
                                <div className="promo-badge">{product.promo}</div>
                                <div className="product-image-container">
                                    <img src={product.image} alt={product.name} className="product-image" />
                                </div>
                                <div className="product-info">
                                    <h3 className="product-title">{product.name}</h3>
                                    <div className="product-price">Rs. {product.price} <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '10px' }}>Rs. {product.originalPrice}</span></div>
                                    <button className="buy-button" onClick={() => handleBuyClick(product)}>
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Checkout Modal */}
            <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`}>
                <div className="checkout-modal">
                    <button className="close-btn" onClick={closeModal}><X size={24} /></button>

                    {orderConfirmed ? (
                        <div style={{ textAlign: 'center', animation: 'slideDown 0.4s ease-out' }}>
                            <CheckCircle size={64} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem auto' }} />
                            <h2 className="modal-title">Order Confirmed!</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                                Thank you, {formData.name}. Your {selectedProduct?.name} will be shipped to {formData.address}.
                                {paymentMethod === 'cod' ? ' Please keep exact change ready for the courier.' : ' Payment was processed successfully.'}
                            </p>
                            <button className="submit-order-btn" style={{ width: '100%' }} onClick={closeModal}>
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 className="modal-title">Complete Your Order</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                <img src={selectedProduct?.image} alt={selectedProduct?.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                                <div>
                                    <h4 style={{ margin: 0 }}>{selectedProduct?.name}</h4>
                                    <p style={{ margin: 0, color: 'var(--primary-color)', fontWeight: 'bold' }}>Rs. {selectedProduct?.price}</p>
                                </div>
                            </div>

                            <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleInputChange} placeholder="E.g. Ayesha Khan" />
                                </div>

                                <div className="form-group">
                                    <label>Mobile Number</label>
                                    <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="03XX-XXXXXXX" />
                                </div>

                                <div className="form-group">
                                    <label>Complete Address</label>
                                    <input type="text" name="address" required value={formData.address} onChange={handleInputChange} placeholder="House, Street, City" />
                                </div>

                                <div className="form-group">
                                    <label>Payment Method</label>
                                    <div className="payment-options">
                                        <div
                                            className={`payment-card ${paymentMethod === 'cod' ? 'active' : ''}`}
                                            onClick={() => setPaymentMethod('cod')}
                                        >
                                            <h4>Cash on Delivery</h4>
                                            <p>Pay at your doorstep</p>
                                        </div>
                                        <div
                                            className={`payment-card ${paymentMethod === 'card' ? 'active' : ''}`}
                                            onClick={() => setPaymentMethod('card')}
                                        >
                                            <h4>Credit/Debit Card</h4>
                                            <p>Pay securely now</p>
                                        </div>
                                    </div>
                                </div>

                                {paymentMethod === 'card' && (
                                    <div className="form-group slide-down">
                                        <label>Card Details</label>
                                        <input type="text" name="cardNumber" required={paymentMethod === 'card'} value={formData.cardNumber} onChange={handleInputChange} placeholder="XXXX-XXXX-XXXX-XXXX" style={{ marginBottom: '0.5rem' }} />
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <input type="text" name="expiry" required={paymentMethod === 'card'} value={formData.expiry} onChange={handleInputChange} placeholder="MM/YY" style={{ flex: 1 }} />
                                            <input type="text" name="cvv" required={paymentMethod === 'card'} value={formData.cvv} onChange={handleInputChange} placeholder="CVV" style={{ flex: 1 }} />
                                        </div>
                                    </div>
                                )}

                                <button type="submit" className="submit-order-btn">
                                    {paymentMethod === 'cod' ? 'Confirm Order via COD' : 'Pay Rs. ' + selectedProduct?.price + ' & Order'}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
