import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaPlay, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';

const featuredTrailers = [
    {
        id: 'gta-vi-t2',
        title: 'Grand Theft Auto VI — Trailer 2',
        game: 'GTA VI',
        videoId: 'QdBZExpgErs',
        description: 'Return to Vice City. Jason and Lucia navigate the sun-soaked criminal underworld of Leonida.',
        tag: 'Latest',
        accent: '#f5c518',
    },
    {
        id: 'rdr2-t3',
        title: 'Red Dead Redemption 2 — Official Trailer #3',
        game: 'Red Dead Redemption 2',
        videoId: 'gmA6MrX81z4',
        description: 'America, 1899. The end of the Wild West era. Arthur Morgan and the Van der Linde gang.',
        tag: 'Classic',
        accent: '#f5a623',
    },
    {
        id: 'gta-online-cs',
        title: 'GTA Online — The Chop Shop',
        game: 'GTA Online',
        videoId: 'JiMcBo3jLbU',
        description: 'The latest major update to GTA Online. New heists, vehicles, and more in Los Santos.',
        tag: 'Update',
        accent: '#00d4ff',
    },
    {
        id: 'max-payne-3',
        title: 'Max Payne 3 — Story Trailer',
        game: 'Max Payne 3',
        videoId: 'C13FQFE02oA',
        description: 'Max Payne is a broken ex-cop on a mission of revenge in the dangerous favelas of São Paulo.',
        tag: 'Action',
        accent: '#e63946',
    },
];

export default function FeaturedTrailers() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);

    const current = featuredTrailers[active];

    function selectTrailer(index) {
        setPlaying(false);
        setActive(index);
    }

    function prev() {
        setPlaying(false);
        setActive((i) => (i - 1 + featuredTrailers.length) % featuredTrailers.length);
    }

    function next() {
        setPlaying(false);
        setActive((i) => (i + 1) % featuredTrailers.length);
    }

    return (
        <section className="ft-section">
            <div className="container">
                {/* Header */}
                <div className="section-header">
                    <div>
                        <p className="section-subtitle">Watch</p>
                        <h2 className="section-title">Featured Trailers</h2>
                    </div>
                    <Link to="/media" className="view-all-link">View All Media →</Link>
                </div>

                <div className="ft-layout">
                    {/* Main Player */}
                    <div className="ft-player-wrap">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.id}
                                className="ft-player"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.3 }}
                                style={{ '--ft-accent': current.accent }}
                            >
                                {playing ? (
                                    /* ── Live YouTube iframe ── */
                                    <iframe
                                        key={current.videoId + '-playing'}
                                        className="ft-iframe"
                                        src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                                        title={current.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />
                                ) : (
                                    /* ── Thumbnail / Play overlay ── */
                                    <div className="ft-thumb" onClick={() => setPlaying(true)}>
                                        <img
                                            src={`https://img.youtube.com/vi/${current.videoId}/maxresdefault.jpg`}
                                            alt={current.title}
                                            className="ft-thumb__img"
                                            onError={(e) => {
                                                e.target.src = `https://img.youtube.com/vi/${current.videoId}/hqdefault.jpg`;
                                            }}
                                        />
                                        <div className="ft-thumb__overlay" />

                                        {/* Big play button */}
                                        <motion.div
                                            className="ft-play-btn"
                                            whileHover={{ scale: 1.12 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <FaPlay />
                                        </motion.div>

                                        {/* Info overlay at bottom */}
                                        <div className="ft-thumb__info">
                                            <span className="ft-tag" style={{ background: current.accent, color: '#000' }}>
                                                {current.tag}
                                            </span>
                                            <h3 className="ft-thumb__title">{current.title}</h3>
                                            <p className="ft-thumb__game">{current.game}</p>
                                        </div>

                                        {/* Fullscreen hint */}
                                        <div className="ft-fullscreen-hint">
                                            <FaExpand />
                                            <span>Click to play</span>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* Player meta (shown below iframe when playing) */}
                        {playing && (
                            <div className="ft-player-meta">
                                <div>
                                    <span className="ft-tag" style={{ background: current.accent, color: '#000' }}>
                                        {current.tag}
                                    </span>
                                    <h3 className="ft-player-meta__title">{current.title}</h3>
                                    <p className="ft-player-meta__desc">{current.description}</p>
                                </div>
                                <button className="ft-stop-btn" onClick={() => setPlaying(false)}>
                                    ✕ Close
                                </button>
                            </div>
                        )}

                        {/* Arrow navigation */}
                        <button className="ft-arrow ft-arrow--left" onClick={prev} aria-label="Previous trailer">
                            <FaChevronLeft />
                        </button>
                        <button className="ft-arrow ft-arrow--right" onClick={next} aria-label="Next trailer">
                            <FaChevronRight />
                        </button>
                    </div>

                    {/* Sidebar playlist */}
                    <div className="ft-playlist">
                        {featuredTrailers.map((trailer, i) => (
                            <motion.button
                                key={trailer.id}
                                className={`ft-playlist-item ${i === active ? 'ft-playlist-item--active' : ''}`}
                                onClick={() => selectTrailer(i)}
                                whileHover={{ x: 4 }}
                                style={{ '--item-accent': trailer.accent }}
                            >
                                <div className="ft-playlist-item__thumb">
                                    <img
                                        src={`https://img.youtube.com/vi/${trailer.videoId}/mqdefault.jpg`}
                                        alt={trailer.title}
                                        onError={(e) => {
                                            e.target.src = `https://img.youtube.com/vi/${trailer.videoId}/hqdefault.jpg`;
                                        }}
                                    />
                                    <div className="ft-playlist-item__play">
                                        <FaPlay />
                                    </div>
                                </div>
                                <div className="ft-playlist-item__info">
                                    <span className="ft-playlist-item__game" style={{ color: trailer.accent }}>
                                        {trailer.game}
                                    </span>
                                    <p className="ft-playlist-item__title">{trailer.title}</p>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Dot indicators */}
                <div className="ft-dots">
                    {featuredTrailers.map((_, i) => (
                        <button
                            key={i}
                            className={`ft-dot ${i === active ? 'ft-dot--active' : ''}`}
                            onClick={() => selectTrailer(i)}
                            aria-label={`Go to trailer ${i + 1}`}
                            style={{ '--dot-color': featuredTrailers[i].accent }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
