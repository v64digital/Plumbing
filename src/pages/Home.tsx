import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';
import { getEnabledServices, getEnabledCategories } from '../config/services';

export function Home() {
  const services = getEnabledServices();
  const categories = getEnabledCategories();

  return (
    <>
      
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span className="rainbow-dot" aria-hidden="true" />
              Professional plumbing care
            </p>
            <h1>
              Clear, careful plumbing for your home
            </h1>
            <p className="hero-lead">
              Oceanic Plumbing provides straightforward plumbing support — repairs, installations and guidance —
              with clear communication at every step. Tell us what you need and we will discuss the practical options.
            </p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">
                Request a Quote
              </Button>
              <Button to="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </div>
            <div className="hero-quick">
              <a href={business.phone.tel} className="quick-link">
                <Icon name="phone" size={18} decorative />
                {business.phone.display}
              </a>
              <a
                href={business.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-link"
              >
                <Icon name="whatsapp" size={18} decorative />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image glass-strong"
              src="/images/plumbing-hero.jpg"
              alt="Professional plumbing work in progress"
            />
          </div>
        </div>
      </section>

      
      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Services</h2>
            <p className="text-muted">
              Confirmed services only. Additional categories appear once the owner verifies they are offered.
            </p>
          </div>
          <div className="card-grid">
            {categories.map((cat) => (
              <Link key={cat.id} to="/services" className="service-card glass glass-rainbow">
                <div className="icon-wrap">
                  <Icon name={cat.icon as any} size={22} decorative />
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <span className="card-link">
                  View services <Icon name="arrow-right" size={14} decorative />
                </span>
              </Link>
            ))}
          </div>
          {services.length > 0 && (
            <div className="featured-services" style={{ marginTop: 'var(--space-10)' }}>
              <h3 style={{ marginBottom: 'var(--space-5)' }}>Featured services</h3>
              <div className="card-grid">
                {services.slice(0, 3).map((s) => (
                  <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                    <div className="icon-wrap">
                      <Icon name={s.icon as any} size={20} decorative />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      
      <section className="section section-sm">
        <div className="container">
          <div className="glass glass-strong about-preview">
            <div>
              <h2>About Oceanic Plumbing</h2>
              <p>
                We focus on clear communication, careful work and honest discussion of options.
                Contact us to discuss your plumbing requirements and the practical options available.
              </p>
              <Button to="/about" variant="secondary" size="sm">
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>How we work</h2>
            <p className="text-muted">Draft values — subject to owner approval. No unverified claims.</p>
          </div>
          <div className="values-grid">
            {[
              { icon: 'clipboard' as const, title: 'Clear scope', text: 'We discuss what is needed before work begins.' },
              { icon: 'shield' as const, title: 'Careful approach', text: 'Protecting your property and prioritising safe practice.' },
              { icon: 'user' as const, title: 'Straightforward talk', text: 'Plain language, no unnecessary jargon.' },
            ].map((v) => (
              <div key={v.title} className="value-card glass">
                <Icon name={v.icon} size={24} decorative />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Simple process</h2>
            <p className="text-muted">Proposed steps — final wording for owner review.</p>
          </div>
          <ol className="process-steps">
            {[
              'Share the issue or goal',
              'We clarify details and options',
              'Agree scope and timing',
              'Complete the work carefully',
              'Review and follow-up as needed',
            ].map((step, i) => (
              <li key={i} className="glass">
                <span className="step-num">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/process" variant="secondary">
              Full process
            </Button>
          </div>
        </div>
      </section>

      
      <section className="section section-sm">
        <div className="container">
          <div className="section-header">
            <h2>Recent work</h2>
          </div>
          <div className="card-grid">
            {[
              { src: '/images/plumbing-installations.jpg', alt: 'Plumbing installations' },
              { src: '/images/plumbing-bathroom.jpg', alt: 'Bathroom plumbing' },
              { src: '/images/plumbing-radiator.jpg', alt: 'Radiator installation' },
            ].map((image) => (
              <div key={image.src} className="glass project-image-card">
                <img src={image.src} alt={image.alt} loading="lazy" />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/projects" variant="ghost" size="sm">
              View projects page
            </Button>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="final-cta glass-strong glass-rainbow">
            <h2>Ready to discuss your plumbing need?</h2>
            <p>Request a quote or reach out by phone or WhatsApp. We will respond with clear next steps.</p>
            <div className="hero-actions">
              <Button to="/request-quote" size="lg" icon="quote">
                Request a Quote
              </Button>
              <a href={business.phone.tel} className="btn btn-secondary btn-lg">
                <Icon name="phone" size={18} decorative />
                Call {business.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
