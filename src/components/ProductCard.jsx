import { motion } from 'framer-motion';
import { FaShoppingCart } from 'react-icons/fa';

export default function ProductCard({ product, index = 0 }) {
  const badgeClass = {
    NEW: 'badge-new',
    SALE: 'badge-sale',
    LIMITED: 'badge-limited',
    'BEST VALUE': 'badge-best',
  }[product.badge] || '';

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <div className="product-card__image-wrap">
        <img src={product.image} alt={product.title} className="product-card__image" loading="lazy" />
        {product.badge && (
          <span className={`badge ${badgeClass} product-card__badge`}>{product.badge}</span>
        )}
        {product.originalPrice && (
          <span className="product-card__discount">
            {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
          </span>
        )}
      </div>
      <div className="product-card__info">
        <span className="product-card__type">{product.type}</span>
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__desc">{product.description}</p>
        {product.platforms.length > 0 && (
          <div className="product-card__platforms">
            {product.platforms.map(p => <span key={p} className="product-card__platform">{p}</span>)}
          </div>
        )}
        <div className="product-card__footer">
          <div className="product-card__pricing">
            {product.originalPrice && (
              <span className="product-card__original">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="product-card__price">${product.price.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary product-card__btn" id={`buy-btn-${product.id}`}>
            <FaShoppingCart /> Buy Now
          </button>
        </div>
      </div>

    </motion.div>
  );
}
