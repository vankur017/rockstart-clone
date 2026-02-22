import { motion } from 'framer-motion';
import NewsCard from '../components/NewsCard';
import { news } from '../data/news';
import { FaSearch } from 'react-icons/fa';
import { useState } from 'react';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

const categories = ['All', 'Game Update', 'DLC', 'Announcement', 'Company', 'Platform', 'Awards'];

export default function NewsPage() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = news.filter((a) => {
        const catMatch = category === 'All' || a.category === category;
        const searchMatch = a.title.toLowerCase().includes(search.toLowerCase()) ||
            a.excerpt.toLowerCase().includes(search.toLowerCase());
        return catMatch && searchMatch;
    });

    const [featured, ...rest] = filtered;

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
                    <p className="section-subtitle">Stay Updated</p>
                    <h1>News &amp; Updates</h1>
                    <p>The latest announcements, DLC reveals, and updates from Rockstar Games.</p>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="news-controls">
                <div className="container news-controls__inner">
                    <div className="news-search">
                        <FaSearch className="news-search__icon" />
                        <input
                            id="news-search-input"
                            type="text"
                            placeholder="Search news..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="news-search__input"
                        />
                    </div>
                    <div className="news-categories">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`news-cat-btn ${category === cat ? 'news-cat-btn--active' : ''}`}
                                onClick={() => setCategory(cat)}
                                id={`news-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {filtered.length === 0 ? (
                        <div className="news-not-found">
                            <p>No articles match your search.</p>
                        </div>
                    ) : (
                        <>
                            {/* Featured */}
                            {featured && (
                                <div className="news-featured-wrap">
                                    <NewsCard article={featured} index={0} featured />
                                </div>
                            )}

                            {/* Rest */}
                            {rest.length > 0 && (
                                <div className="news-grid">
                                    {rest.map((article, i) => (
                                        <NewsCard key={article.id} article={article} index={i} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </motion.div>
    );
}
