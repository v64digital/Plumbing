import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

export function About() {
  return (
    <div className="page-about">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">About us</p>
          <h1>About Oceanic Plumbing</h1>
          <p className="lead">
            Oceanic Plumbing is focused on providing clear, careful plumbing support.
            Detailed company history, founding year, team biographies and credentials will be published
            once the owner supplies verified information.
          </p>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="glass glass-strong" style={{ padding: 'var(--space-8)' }}>
            <h2>Our approach</h2>
            <p>
              We prioritise straightforward communication, careful assessment and agreed scope before work begins.
              Draft values below are proposed for owner review and are not claims of experience, certification or results.
            </p>
            <ul className="approach-list">
              <li>
                <Icon name="check" size={18} decorative />
                <span>Clear discussion of the issue and practical options</span>
              </li>
              <li>
                <Icon name="check" size={18} decorative />
                <span>Work arranged only after mutual understanding of scope</span>
              </li>
              <li>
                <Icon name="check" size={18} decorative />
                <span>Respect for property and safe working practices</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <h2>Team & credentials</h2>
          <div className="empty-state glass">
            <Icon name="user" size={36} decorative />
            <p>
              Team names, photos and professional credentials (including any regulated qualifications)
              will appear here when confirmed by the owner. No unverified claims are shown.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          <div className="final-cta glass">
            <h2>Get in touch</h2>
            <p>Questions about how we work? Call, message or request a quote.</p>
            <div className="hero-actions">
              <Button to="/request-quote" icon="quote">
                Request a Quote
              </Button>
              <a href={business.phone.tel} className="btn btn-secondary">
                <Icon name="phone" size={18} decorative />
                {business.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
