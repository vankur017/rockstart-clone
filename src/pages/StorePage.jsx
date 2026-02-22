import { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products, productCategories } from '../data/products';
import FilterBar from '../components/FilterBar';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

export default function StorePage() {
    const [category, setCategory] = useState('All');

    const filtered = category === 'All'
        ? products
        : products.filter((p) => p.type === category);

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
        >
            {/* Hero Banner */}
            <div className="store-hero">
                <div className="store-hero__bg" />
                <div className="container store-hero__content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="store-hero__eyebrow">Official Store</span>
                        <h1 className="store-hero__title">Rockstar Store</h1>
                        <p className="store-hero__desc">
                            Games, DLC, and exclusive merchandise. Get more from your favorite Rockstar titles.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Featured Product */}
            <div className="store-featured">
                <div className="container">
                    <div className="store-featured__card">
                        <div className="store-featured__info">
                            <span className="badge badge-new">Now Available</span>
                            <h2>Grand Theft Auto VI</h2>
                            <p>Pre-order the most anticipated game in history. Available in Standard and Ultimate Editions.</p>
                            <div className="store-featured__pricing">
                                <span className="store-featured__from">Starting from</span>
                                <span className="store-featured__price">$69.99</span>
                            </div>
                            <div className="store-featured__actions">
                                <button className="btn btn-primary" id="store-preorder-btn">Pre-Order Now</button>
                                <button className="btn btn-secondary" id="store-learn-more-btn">Learn More</button>
                            </div>
                        </div>
                        <div className="store-featured__image">
                            <img src="https://placehold.co/500x700/1a0a2e/f5c518?text=GTA+VI" alt="GTA VI" />
                        </div>
                    </div>
                </div>
            </div>

            {/* All Products */}
            <section className="section">
                <div className="container">
                    <div className="section-header" style={{ marginBottom: '2rem' }}>
                        <div>
                            <p className="section-subtitle">Shop</p>
                            <h2 className="section-title">All Products</h2>
                        </div>
                    </div>
                    <div style={{ marginBottom: '2rem' }}>
                        <FilterBar
                            options={productCategories}
                            active={category}
                            onChange={setCategory}
                            label="Category"
                        />
                    </div>
                    {filtered.length > 0 ? (
                        <div className="store-grid">
                            {filtered.map((product, i) => (
                                <ProductCard key={product.id} product={product} index={i} />
                            ))}
                        </div>
                    ) : (
                        <p className="store-no-results">
                            No products found in this category.
                        </p>
                    )}
                </div>
            </section>
        </motion.div>
    );
}
