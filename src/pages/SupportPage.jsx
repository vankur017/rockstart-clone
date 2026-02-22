import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaChevronDown, FaEnvelope, FaHeadset, FaBook } from 'react-icons/fa';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

const faqs = [
    {
        id: 1,
        q: 'How do I link my Rockstar Social Club account?',
        a: "Visit the Rockstar Games Social Club website at socialclub.rockstargames.com and sign in with your existing account. Then go to Settings > Linked Accounts to connect your platform accounts (PlayStation, Xbox, Steam).",
    },
    {
        id: 2,
        q: 'Why is my GTA Online character missing?',
        a: "Character data is stored on Rockstar's servers. Try logging out of Social Club and back in. If the issue persists, check the Rockstar Support status page for any ongoing server issues.",
    },
    {
        id: 3,
        q: 'How do I transfer my GTA Online character to a new platform?',
        a: "Character transfers are handled in-game. On PS5 or Xbox Series X|S, load the game and select 'Transfer Character' from the main menu. Your progress, cash, and rank will carry over.",
    },
    {
        id: 4,
        q: 'I purchased a Shark Card but haven\'t received my GTA$. What should I do?',
        a: "Please allow up to 72 hours for Shark Card funds to appear. If they haven't arrived, contact Rockstar Support with your transaction ID. We'll investigate immediately.",
    },
    {
        id: 5,
        q: 'How do I report a cheater or griefer in GTA Online?',
        a: "Open the in-game menu, navigate to the player you want to report, and select 'Report Player'. You can report for cheating, offensive language, or unsporting behavior. All reports are investigated.",
    },
    {
        id: 6,
        q: 'What are the PC system requirements for GTA V?',
        a: "Minimum: OS Windows 10 64-bit, CPU Intel Core i5 3470, RAM 8GB, GPU NVIDIA GTX 660. Recommended: OS Windows 11 64-bit, CPU Intel Core i7 8700, RAM 16GB, GPU NVIDIA GTX 1080.",
    },
    {
        id: 7,
        q: 'How do I recover a hacked Rockstar account?',
        a: "Go to socialclub.rockstargames.com/password-reset and enter your email. Check your inbox for a verification code. If you no longer have access to the email, contact Support with proof of account ownership.",
    },
];

const helpArticles = [
    { icon: <FaHeadset />, title: 'Contact Support', desc: 'Reach our support team directly', color: '#f5c518' },
    { icon: <FaBook />, title: 'Knowledge Base', desc: 'Browse hundreds of help articles', color: '#00d4ff' },
    { icon: <FaEnvelope />, title: 'Email Us', desc: 'Get help via email within 24 hours', color: '#e63946' },
];

function FaqItem({ faq }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
            <button
                className="faq-item__question"
                onClick={() => setOpen(!open)}
                id={`faq-${faq.id}`}
            >
                <span>{faq.q}</span>
                <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="faq-icon"
                >
                    <FaChevronDown />
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="faq-item__answer"
                    >
                        <p>{faq.a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function SupportPage() {
    const [search, setSearch] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const filteredFaqs = faqs.filter(
        (faq) =>
            faq.q.toLowerCase().includes(search.toLowerCase()) ||
            faq.a.toLowerCase().includes(search.toLowerCase())
    );

    const validate = () => {
        const e = {};
        if (!formData.name.trim()) e.name = 'Name is required';
        if (!formData.email.trim()) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email address';
        if (!formData.subject.trim()) e.subject = 'Subject is required';
        if (!formData.message.trim()) e.message = 'Message is required';
        else if (formData.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setErrors({});
        setSubmitted(true);
    };

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    };

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
        >
            {/* Hero with Search */}
            <div className="support-hero">
                <div className="support-hero__bg" />
                <div className="container support-hero__content">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <p className="section-subtitle">We're Here to Help</p>
                        <h1>Support Center</h1>
                        <p>Search our knowledge base or reach out directly to our team.</p>
                        <div className="support-search">
                            <FaSearch className="support-search__icon" />
                            <input
                                id="support-search-input"
                                type="text"
                                placeholder="Search FAQs and help articles..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Help Cards */}
            <div className="help-cards-row">
                <div className="container help-cards-grid">
                    {helpArticles.map((item, i) => (
                        <motion.div
                            key={item.title}
                            className="help-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{ '--card-color': item.color }}
                        >
                            <div className="help-card__icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* FAQ */}
            <section className="section">
                <div className="container">
                    <div className="support-layout">
                        {/* FAQ Left */}
                        <div className="faq-section">
                            <p className="section-subtitle">Common Questions</p>
                            <h2 className="section-title">FAQ</h2>
                            {filteredFaqs.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>No results for "{search}".</p>
                            ) : (
                                <div className="faq-list">
                                    {filteredFaqs.map((faq) => <FaqItem key={faq.id} faq={faq} />)}
                                </div>
                            )}
                        </div>

                        {/* Contact Form Right */}
                        <div className="contact-section">
                            <p className="section-subtitle">Get In Touch</p>
                            <h2 className="section-title">Contact Us</h2>

                            {submitted ? (
                                <motion.div
                                    className="form-success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="form-success__icon">✓</div>
                                    <h3>Message Sent!</h3>
                                    <p>We'll get back to you within 24 hours.</p>
                                    <button className="btn btn-outline-yellow" onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}>
                                        Send Another
                                    </button>
                                </motion.div>
                            ) : (
                                <form className="contact-form" onSubmit={handleSubmit} id="contact-form" noValidate>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="form-name">Name</label>
                                            <input
                                                id="form-name"
                                                type="text"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => handleChange('name', e.target.value)}
                                                className={errors.name ? 'form-input--error' : ''}
                                            />
                                            {errors.name && <span className="form-error">{errors.name}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="form-email">Email</label>
                                            <input
                                                id="form-email"
                                                type="email"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={(e) => handleChange('email', e.target.value)}
                                                className={errors.email ? 'form-input--error' : ''}
                                            />
                                            {errors.email && <span className="form-error">{errors.email}</span>}
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="form-subject">Subject</label>
                                        <input
                                            id="form-subject"
                                            type="text"
                                            placeholder="What can we help you with?"
                                            value={formData.subject}
                                            onChange={(e) => handleChange('subject', e.target.value)}
                                            className={errors.subject ? 'form-input--error' : ''}
                                        />
                                        {errors.subject && <span className="form-error">{errors.subject}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="form-message">Message</label>
                                        <textarea
                                            id="form-message"
                                            rows={6}
                                            placeholder="Please describe your issue in detail..."
                                            value={formData.message}
                                            onChange={(e) => handleChange('message', e.target.value)}
                                            className={errors.message ? 'form-input--error' : ''}
                                        />
                                        {errors.message && <span className="form-error">{errors.message}</span>}
                                    </div>
                                    <button type="submit" className="btn btn-primary" id="contact-submit-btn" style={{ width: '100%', justifyContent: 'center' }}>
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
        .support-hero {
          position: relative;
          padding: 8rem 0 5rem;
          overflow: hidden;
        }
        .support-hero__bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #0a0a0a 0%, #0a1520 100%);
        }
        .support-hero__bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 30% 60%, rgba(0,212,255,0.06) 0%, transparent 55%);
        }
        .support-hero__content { position: relative; z-index: 1; }
        .support-hero__content h1 { margin-bottom: 0.5rem; }
        .support-hero__content > div > p { margin-bottom: 2rem; }
        .support-search {
          position: relative;
          max-width: 560px;
        }
        .support-search__icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .support-search input {
          width: 100%;
          padding: 1rem 1.25rem 1rem 3rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 40px;
          color: var(--text-primary);
          font-size: 1rem;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s ease;
        }
        .support-search input:focus { outline: none; border-color: var(--accent-yellow); }

        .help-cards-row { padding: 2.5rem 0; background: var(--bg-secondary); border-bottom: 1px solid var(--border); }
        .help-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .help-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .help-card:hover {
          transform: translateY(-4px);
          border-color: var(--card-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .help-card__icon {
          font-size: 2rem;
          color: var(--card-color);
          margin-bottom: 1rem;
        }
        .help-card h3 { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; margin-bottom: 0.5rem; }
        .help-card p { font-size: 0.85rem; color: var(--text-muted); }

        .support-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .faq-list { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1.5rem; }
        .faq-item {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }
        .faq-item--open { border-color: var(--accent-yellow); }
        .faq-item__question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.25rem;
          text-align: left;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          gap: 1rem;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .faq-item__question:hover { background: rgba(245,197,24,0.03); }
        .faq-icon { color: var(--text-muted); font-size: 0.75rem; flex-shrink: 0; }
        .faq-item--open .faq-icon { color: var(--accent-yellow); }
        .faq-item__answer { overflow: hidden; }
        .faq-item__answer p {
          padding: 0 1.25rem 1.25rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .contact-form { margin-top: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
        .form-group label { font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.08em; }
        .form-group input, .form-group textarea {
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          color: var(--text-primary);
          font-size: 0.9rem;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s ease;
          resize: vertical;
        }
        .form-group input:focus, .form-group textarea:focus { outline: none; border-color: var(--accent-yellow); }
        .form-input--error { border-color: var(--accent-red) !important; }
        .form-error { font-size: 0.75rem; color: var(--accent-red); }

        .form-success {
          text-align: center;
          padding: 3rem 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          margin-top: 1.5rem;
        }
        .form-success__icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #1a2e1a;
          border: 2px solid #39d353;
          color: #39d353;
          font-size: 1.5rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }
        .form-success h3 { font-family: 'Bebas Neue', sans-serif; font-size: 2rem; margin-bottom: 0.5rem; }
        .form-success p { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 2rem; }

        @media (max-width: 1024px) {
          .support-layout { grid-template-columns: 1fr; gap: 3rem; }
          .help-cards-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
        </motion.div>
    );
}
