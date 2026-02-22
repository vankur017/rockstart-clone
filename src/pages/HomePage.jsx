import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import ScrollSequence from '../components/ScrollSequence';
import NewsCard from '../components/NewsCard';
import VideoModal from '../components/VideoModal';
import FeaturedTrailers from '../components/FeaturedTrailers';
import { news } from '../data/news';
import { useState } from 'react';
import { FaDesktop, FaPlaystation, FaXbox, FaGamepad } from 'react-icons/fa';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

const categories = [
  { icon: <FaPlaystation />, label: 'PlayStation', color: '#003087' },
  { icon: <FaXbox />, label: 'Xbox', color: '#107C10' },
  { icon: <FaDesktop />, label: 'PC', color: '#00d4ff' },
  { icon: <FaGamepad />, label: 'Online', color: '#f5c518' },
];

export default function HomePage() {
  const [activeVideo, setActiveVideo] = useState(null);
  const latestNews = news.slice(0, 3);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>

      {/* Hero Slider */}
      <HeroSlider />

      {/* Scroll Sequence */}
      <ScrollSequence />

      {/* ── Featured Trailers (YouTube iframes) ── */}
      <FeaturedTrailers />

      {/* Latest News */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-subtitle">What's New</p>
              <h2 className="section-title">Latest News</h2>
            </div>
            <Link to="/news" className="view-all-link">View All News →</Link>
          </div>
          <div className="grid-3">
            {latestNews.map((article, i) => (
              <NewsCard key={article.id} article={article} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Game Categories */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-centered">
            <p className="section-subtitle">Play Anywhere</p>
            <h2 className="section-title">Choose Your Platform</h2>
          </div>
          <div className="platform-cards-grid">
            {categories.map((cat) => (
              <motion.div
                key={cat.label}
                className="platform-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.04, y: -5 }}
                transition={{ duration: 0.3 }}
                style={{ '--platform-color': cat.color }}
              >
                <Link to="/games">
                  <div className="platform-card__icon">{cat.icon}</div>
                  <span className="platform-card__label">{cat.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta">
        <div className="home-cta__bg" />
        <div className="container home-cta__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-subtitle">The Next Chapter</p>
            <h2 className="section-title">Grand Theft Auto VI</h2>
            <p className="home-cta__desc">
              Return to Vice City. The biggest, most immersive experience ever.
            </p>
            <div className="home-cta__actions">
              <Link to="/games/gta-vi" className="btn btn-primary">Learn More</Link>
              <Link to="/store" className="btn btn-secondary">Pre-Order Now</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal (for any future modal triggers) */}
      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}

    </motion.div>
  );
}
