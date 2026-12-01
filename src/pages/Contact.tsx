import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business, hasEmail, hasAddress } from '../config/business';

export function Contact() {
  return (
    <div className="page-contact">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">Get in touch</p>
          <h1>Contact Oceanic Plumbing</h1>
          <p className="lead">
            Reach us by phone or WhatsApp. Additional contact channels appear once the owner confirms them.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="contact-grid">
            <a href={business.phone.tel} className="contact-card glass">
              <Icon name="phone" size={28} decorative />
              <h2>Call</h2>
              <p>{business.phone.display}</p>
            </a>
            <a
              href={business.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass"
            >
              <Icon name="whatsapp" size={28} decorative />
              <h2>WhatsApp</h2>
              <p>Message us on WhatsApp</p>
            </a>
            <a href={`mailto:${business.email}`} className="contact-card glass">
              <Icon name="mail" size={28} decorative />
              <h2>Email</h2>
              <p>{business.email}</p>
            </a>
            <div className="contact-card glass">
              <Icon name="quote" size={28} decorative />
              <h2>Request a Quote</h2>
              <p>Use the multi-step form for a structured enquiry.</p>
              <Button to="/request-quote" size="sm" style={{ marginTop: 'var(--space-3)' }}>
                Open form
              </Button>
            </div>
          </div>

          {(!hasEmail() || !hasAddress()) && (
            <div className="glass" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
              <h3>Additional details pending</h3>
              <ul className="simple-list">
                {!hasEmail() && <li>Business email — not yet configured</li>}
                {!hasAddress() && <li>Physical address / map — not yet configured</li>}
                <li>Opening hours — not yet confirmed</li>
                <li>Social profiles — not yet confirmed</li>
              </ul>
              <p className="form-hint" style={{ marginTop: 'var(--space-3)' }}>
                These fields remain hidden from public view until the owner supplies verified information.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
