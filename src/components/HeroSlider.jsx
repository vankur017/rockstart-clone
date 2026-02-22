import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import heroGtavi from '../assets/Jason_and_Lucia_01_With_Logos/Jason_and_Lucia_01_With_Logos_landscape.jpg';
import heroRdr2 from '../assets/hero-rdr2-hq.png';
import heroGtaOnline from '../assets/hero-gtaonline-hq.png';

const slides = [
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    tagline: 'Return to Vice City',
    subtitle: 'Coming 2025 — PS5 & Xbox Series X|S',
    bg: heroGtavi,
    accent: '#f5c518',
    learnMore: '/games/gta-vi',
    trailerLink: 'https://www.youtube.com/watch?v=QdBZExpgErs',
  },
  {
    id: 'red-dead-2',
    title: 'Red Dead Redemption 2',
    tagline: 'The end of an era.',
    subtitle: 'Available Now — PS4, Xbox, PC',
    bg: heroRdr2,
    accent: '#f5a623',
    learnMore: '/games/red-dead-2',
    trailerLink: 'https://www.youtube.com/watch?v=gmA6MrX81z4',
  },
  {
    id: 'gta-online',
    title: 'GTA Online',
    tagline: 'Your world. Your rules.',
    subtitle: 'Free to Play — PS5 & Xbox Series X|S',
    bg: heroGtaOnline,
    accent: '#00d4ff',
    learnMore: '/games/gta-online',
    trailerLink: 'https://www.youtube.com/watch?v=JiMcBo3jLbU',
  },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
};

export default function HeroSlider() {
  const [[index, direction], setIndex] = useState([0, 1]);

  const paginate = useCallback((dir) => {
    setIndex(([cur]) => [(cur + dir + slides.length) % slides.length, dir]);
  }, []);

  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paginate]);

  const slide = slides[index];

  return (
    <div className="hero-slider">
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={index}
          className="hero-slide"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{ backgroundImage: `url(${slide.bg})` }}
        >
          {/* Gradient overlays */}
          <div className="hero-slide__overlay" />
          <div className="hero-slide__gradient" style={{ '--accent': slide.accent }} />

          {/* Content */}
          <div className="container hero-slide__content">
            <motion.p
              className="hero-slide__subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {slide.subtitle}
            </motion.p>
            <motion.h1
              className="hero-slide__title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ color: slide.accent }}
            >
              {slide.title}
            </motion.h1>
            <motion.p
              className="hero-slide__tagline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {slide.tagline}
            </motion.p>
            <motion.div
              className="hero-slide__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link to={slide.learnMore} className="btn btn-primary">Learn More</Link>
              <a href={slide.trailerLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <FaPlay /> Watch Trailer
              </a>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrow Controls */}
      <button className="hero-slider__arrow hero-slider__arrow--left" onClick={() => paginate(-1)} id="slider-prev">
        <FaChevronLeft />
      </button>
      <button className="hero-slider__arrow hero-slider__arrow--right" onClick={() => paginate(1)} id="slider-next">
        <FaChevronRight />
      </button>

      {/* Dot Indicators */}
      <div className="hero-slider__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-slider__dot ${i === index ? 'hero-slider__dot--active' : ''}`}
            onClick={() => setIndex([i, i > index ? 1 : -1])}
            style={{ '--active-color': slides[i].accent }}
          />
        ))}
      </div>

    </div>
  );
}
