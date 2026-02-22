import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { games } from '../data/games';
import { FaArrowLeft, FaPlay } from 'react-icons/fa';
import { useState } from 'react';
import VideoModal from '../components/VideoModal';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function GameDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showTrailer, setShowTrailer] = useState(false);
  const game = games.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="game-not-found">
        <h2>Game Not Found</h2>
        <p>The game you're looking for doesn't exist.</p>
        <Link to="/games" className="btn btn-primary">Back to Games</Link>
      </div>
    );
  }

  const related = games.filter((g) => g.id !== game.id && g.genre === game.genre).slice(0, 3);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <div className="game-detail-hero">
        <div className="game-detail-hero__bg" style={{ backgroundImage: `url(${game.cover})` }} />
        <div className="game-detail-hero__overlay" />
        <div className="container game-detail-hero__content">
          <button className="game-detail-back" onClick={() => navigate(-1)}>
            <FaArrowLeft /> Back
          </button>
          <div className="game-detail-hero__inner">
            <div className="game-detail-hero__cover">
              <img src={game.cover} alt={game.title} />
            </div>
            <div className="game-detail-hero__info">
              <div className="game-detail-hero__meta">
                <span className="badge badge-new">{game.genre}</span>
                <span className="rating-chip">{game.rating}</span>
                {game.isNew && <span className="badge badge-new">New</span>}
              </div>
              <h1 className="game-detail-hero__title">{game.title}</h1>
              <p className="game-detail-hero__tagline">{game.tagline}</p>
              <div className="game-detail-hero__platforms">
                {game.platform.map(p => <span key={p} className="detail-platform">{p}</span>)}
              </div>
              <p className="game-detail-hero__year">Release Year: <strong>{game.year}</strong></p>
              <p className="game-detail-hero__desc">{game.description}</p>
              <div className="game-detail-hero__actions">
                <Link to="/store" className="btn btn-primary">Buy Now</Link>
                {game.trailer && (
                  <button className="btn btn-secondary" onClick={() => setShowTrailer(true)}>
                    <FaPlay /> Watch Trailer
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots */}
      {game.screenshots?.length > 0 && (
        <section className="section">
          <div className="container">
            <p className="section-subtitle">Gallery</p>
            <h2 className="section-title">Screenshots</h2>
            <div className="screenshots-grid">
              {game.screenshots.map((s, i) => (
                <motion.div
                  key={i}
                  className="screenshot-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <img src={s} alt={`Screenshot ${i + 1}`} loading="lazy" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Games */}
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <p className="section-subtitle">More Like This</p>
            <h2 className="section-title">Related Games</h2>
            <div className="grid-3">
              {related.map((g, i) => (
                <motion.div
                  key={g.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={`/games/${g.id}`} className="related-game-card">
                    <img src={g.cover} alt={g.title} loading="lazy" />
                    <div className="related-game-card__info">
                      <span>{g.genre}</span>
                      <h3>{g.title}</h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trailer Modal */}
      {showTrailer && game.trailer && (
        <VideoModal
          video={{ title: game.title, videoId: game.trailer.split('/').pop(), game: game.title }}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </motion.div>
  );
}
