import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function GameCard({ game, index = 0 }) {
  return (
    <motion.div
      className="game-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link to={`/games/${game.id}`} className="game-card__inner">
        <div className="game-card__image-wrap">
          <img
            src={game.cover}
            alt={game.title}
            className="game-card__image"
            loading="lazy"
          />
          <div className="game-card__overlay">
            <span className="game-card__cta">View Details <FaArrowRight /></span>
          </div>
          {game.isNew && <span className="badge badge-new game-card__badge">New</span>}
        </div>
        <div className="game-card__info">
          <span className="game-card__genre">{game.genre}</span>
          <h3 className="game-card__title">{game.title}</h3>
          <div className="game-card__meta">
            <span className="game-card__year">{game.year}</span>
            <div className="game-card__platforms">
              {game.platform.slice(0, 3).map(p => (
                <span key={p} className="game-card__platform">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </Link>

    </motion.div>
  );
}
