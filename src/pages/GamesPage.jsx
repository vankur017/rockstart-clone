import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import GameCard from '../components/GameCard';
import FilterBar from '../components/FilterBar';
import { games, genres, platforms, years } from '../data/games';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

export default function GamesPage() {
    const [genre, setGenre] = useState('All');
    const [platform, setPlatform] = useState('All');
    const [year, setYear] = useState('All');

    const filtered = useMemo(() => {
        return games.filter((g) => {
            const genreMatch = genre === 'All' || g.genre === genre;
            const platformMatch = platform === 'All' || g.platform.includes(platform);
            const yearMatch = year === 'All' || String(g.year) === year;
            return genreMatch && platformMatch && yearMatch;
        });
    }, [genre, platform, year]);

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
        >
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container">
                    <p className="section-subtitle">Browse</p>
                    <h1>Games</h1>
                    <p>Explore our catalog of award-winning titles spanning over two decades of entertainment.</p>
                </div>
            </div>

            {/* Filters */}
            <div className="games-filters">
                <div className="container">
                    <div className="games-filters__row">
                        <FilterBar options={genres} active={genre} onChange={setGenre} label="Genre" />
                        <FilterBar options={platforms} active={platform} onChange={setPlatform} label="Platform" />
                        <FilterBar options={years} active={year} onChange={setYear} label="Year" />
                    </div>
                    <p className="games-count">{filtered.length} game{filtered.length !== 1 ? 's' : ''} found</p>
                </div>
            </div>

            {/* Grid */}
            <section className="section">
                <div className="container">
                    {filtered.length > 0 ? (
                        <div className="games-grid">
                            {filtered.map((game, i) => (
                                <GameCard key={game.id} game={game} index={i} />
                            ))}
                        </div>
                    ) : (
                        <div className="games-empty">
                            <p>No games match your filters.</p>
                            <button
                                className="btn btn-outline-yellow"
                                onClick={() => { setGenre('All'); setPlatform('All'); setYear('All'); }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </motion.div>
    );
}
