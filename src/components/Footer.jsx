import { Link } from 'react-router-dom';
import { FaTwitter, FaYoutube, FaInstagram, FaTwitch, FaDiscord } from 'react-icons/fa';

const footerLinks = {
  Games: [
    { label: 'GTA VI', to: '/games/gta-vi' },
    { label: 'GTA Online', to: '/games/gta-online' },
    { label: 'Red Dead Redemption 2', to: '/games/red-dead-2' },
    { label: 'All Games', to: '/games' },
  ],
  Company: [
    { label: 'About Rockstar', to: '/' },
    { label: 'Careers', to: '/' },
    { label: 'Press', to: '/' },
    { label: 'Legal', to: '/' },
  ],
  Help: [
    { label: 'Support', to: '/support' },
    { label: 'Social Club', to: '/' },
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
  ],
};

const socials = [
  { icon: <FaTwitter />, href: 'https://twitter.com/RockstarGames', label: 'Twitter' },
  { icon: <FaYoutube />, href: 'https://youtube.com/@RockstarGames', label: 'YouTube' },
  { icon: <FaInstagram />, href: 'https://instagram.com/rockstargames', label: 'Instagram' },
  { icon: <FaTwitch />, href: 'https://twitch.tv/rockstargames', label: 'Twitch' },
  { icon: <FaDiscord />, href: '#', label: 'Discord' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span>R</span><span className="footer__logo-star">★</span>
            </div>
            <p>
              Rockstar Games is a leading developer and publisher of interactive entertainment
              worldwide. Creators of Grand Theft Auto, Red Dead Redemption, and more.
            </p>
            <div className="footer__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="footer__social">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="footer__col">
              <h4 className="footer__col-title">{section}</h4>
              <ul>
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © 2026 Rockstar Games, Inc. All rights reserved. This is a fan-made clone project.
          </p>
          <div className="footer__ratings">
            <span className="rating-chip">M</span>
            <span className="footer__esrb-text">Mature 17+ — Blood and Gore, Intense Violence, Nudity, Strong Language, Strong Sexual Content, Use of Drugs and Alcohol</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
