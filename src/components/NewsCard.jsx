import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt, FaTag } from 'react-icons/fa';

export default function NewsCard({ article, index = 0, featured = false }) {
  return (
    <motion.article
      className={`news-card ${featured ? 'news-card--featured' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link to={`/news#article-${article.id}`} className="news-card__inner">
        <div className="news-card__image-wrap">
          <img src={article.image} alt={article.title} className="news-card__image" loading="lazy" />
          <div className="news-card__image-overlay" />
          <span className="news-card__category"><FaTag /> {article.category}</span>
        </div>
        <div className="news-card__content">
          <div className="news-card__meta">
            <div className="news-card__date">
              <FaCalendarAlt />
              <span>{article.date}</span>
            </div>
            {article.source && (
              <span className="news-card__source">{article.source}</span>
            )}
          </div>
          <h3 className="news-card__title">{article.title}</h3>
          {(featured || true) && <p className="news-card__excerpt">{article.excerpt}</p>}
          <span className="news-card__read-more">Read More <FaArrowRight /></span>
        </div>
      </Link>

    </motion.article>
  );
}
