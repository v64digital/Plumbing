import { Link } from '../ui/Link';
import { Icon, IconTikTok, IconFacebook, IconYouTube, IconInstagram, IconLinkedIn, IconX, IconPinterest, IconThreads, IconTelegram, IconReddit, IconSnapchat } from '../ui/Icon';
import { business, developerConfig } from '../../config/business';
import { footerNav } from '../../config/navigation';

const socials = [
  { label: 'TikTok', href: business.social.tiktok, Icon: IconTikTok },
  { label: 'Facebook', href: business.social.facebook, Icon: IconFacebook },
  { label: 'YouTube', href: business.social.youtube, Icon: IconYouTube },
  { label: 'Instagram', href: business.social.instagram, Icon: IconInstagram },
  { label: 'LinkedIn', href: business.social.linkedin, Icon: IconLinkedIn },
  { label: 'X', href: business.social.x, Icon: IconX },
  { label: 'Pinterest', href: business.social.pinterest, Icon: IconPinterest },
  { label: 'Threads', href: business.social.threads, Icon: IconThreads },
  { label: 'Telegram', href: business.social.telegram, Icon: IconTelegram },
  { label: 'Reddit', href: business.social.reddit, Icon: IconReddit },
  { label: 'Snapchat', href: business.social.snapchat, Icon: IconSnapchat },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="rainbow-edge" aria-hidden="true" />
      <div className="footer-inner container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <span className="logo-mark" aria-hidden="true"><img src="/images/plumbing-logo.png" alt="" /></span>
              <span className="logo-text">{business.name}</span>
            </Link>
            <p className="footer-tagline">{business.tagline}</p>
            <div className="footer-contact">
              <a href={business.phone.tel} className="footer-link">
                <Icon name="phone" size={16} decorative />
                {business.phone.display}
              </a>
              <a
                href={business.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <Icon name="whatsapp" size={16} decorative />
                WhatsApp: {business.whatsapp.display}
              </a>
              <a href={`mailto:${business.email}`} className="footer-link">
                <Icon name="mail" size={16} decorative />
                {business.email}
              </a>
            </div>
            <div className="footer-socials" aria-label="Social media profiles">
              {socials.map(({ label, href, Icon: SocialIcon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <SocialIcon size={19} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-nav-block">
            <h3 className="footer-heading">Explore</h3>
            <ul>
              {footerNav
                .filter((n) => !['Privacy', 'Terms'].includes(n.label))
                .map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="footer-nav-block">
            <h3 className="footer-heading">Legal</h3>
            <ul>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
            <p className="footer-note text-muted">
              Templates marked for owner legal review. No jurisdiction or entity details are assumed.
            </p>
          </div>
        </div>

        <section className="footer-developer" aria-label="Website designer and developer">
          <img className="developer-logo" src={developerConfig.logo} alt="V64 Digital" loading="lazy" />
          <span className="footer-developer-label">Website Designed &amp; Developed By</span>
          <a className="footer-developer-name" href={developerConfig.url} target="_blank" rel="noopener noreferrer">
            {developerConfig.name}
          </a>
          <a className="footer-developer-domain" href={developerConfig.url} target="_blank" rel="noopener noreferrer">
            v64digital.com
          </a>
        </section>

        <div className="footer-bottom">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
