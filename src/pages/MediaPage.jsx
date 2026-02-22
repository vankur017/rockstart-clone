import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoModal from '../components/VideoModal';
import FilterBar from '../components/FilterBar';
import { videos, categories } from '../data/media';
import { FaPlay } from 'react-icons/fa';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function MediaPage() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="section-subtitle">Watch &amp; Enjoy</p>
          <h1>Media &amp; Trailers</h1>
          <p>Trailers, gameplay footage, and behind-the-scenes content from Rockstar Games.</p>
        </div>
      </div>

      {/* Featured Video */}
      <div className="media-featured">
        <div className="container media-featured__inner">
          <div className="media-featured__thumb" onClick={() => setActiveVideo(videos[0])}>
            <img src={videos[0].thumbnail} alt={videos[0].title} />
            <div className="media-featured__overlay">
              <div className="media-featured__play"><FaPlay /></div>
              <div className="media-featured__label">
                <span>Featured</span>
                <h3>{videos[0].title}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-header media-gallery-header">
            <div>
              <p className="section-subtitle">Browse</p>
              <h2 className="section-title">Video Gallery</h2>
            </div>
          </div>
          <div className="media-filter-wrap">
            <FilterBar options={categories} active={activeCategory} onChange={setActiveCategory} label="Category" />
          </div>
          <div className="media-grid">
            <AnimatePresence mode="wait">
              {filtered.map((video, i) => (
                <motion.div
                  key={video.id}
                  className="media-thumb"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setActiveVideo(video)}
                >
                  <div className="media-thumb__wrap">
                    <img src={video.thumbnail} alt={video.title} loading="lazy" />
                    <div className="media-thumb__overlay">
                      <div className="media-thumb__play"><FaPlay /></div>
                    </div>
                    <span className="media-thumb__cat">{video.category}</span>
                  </div>
                  <div className="media-thumb__info">
                    <h4 className="media-thumb__title">{video.title}</h4>
                    <span className="media-thumb__game">{video.game}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
