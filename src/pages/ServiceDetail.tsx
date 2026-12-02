import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Link } from '../components/ui/Link';
import { business } from '../config/business';
import { getServiceBySlug, getEnabledServices } from '../config/services';

interface Props {
  slug: string;
}

const serviceImages: Record<string, string> = {
  'general-plumbing': '/images/plumbing-installations.jpg',
  'plumbing-repairs': '/images/plumbing-repairs.jpg',
  'plumbing-installations': '/images/plumbing-installations.jpg',
  'leak-detection': '/images/plumbing-leak.jpg',
  'pipework-repairs': '/images/plumbing-pipework.png',
  'drain-clearance': '/images/plumbing-drain.png',
  'boiler-support': '/images/plumbing-radiator.png',
  'unvented-cylinders': '/images/plumbing-cylinder.png',
  'bathroom-plumbing': '/images/plumbing-bathroom.png',
};

export function ServiceDetail({ slug }: Props) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="section">
        <div className="container">
          <h1>Service not found</h1>
          <p>This service is not available or has not been confirmed yet.</p>
          <Button to="/services" variant="secondary">
            All services
          </Button>
        </div>
      </section>
    );
  }

  const related = getEnabledServices().filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="page-service-detail">
      <section className="section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron-right" size={14} decorative />
            <Link to="/services">Services</Link>
            <Icon name="chevron-right" size={14} decorative />
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className="service-hero">
            <div className="icon-wrap large">
              <Icon name={service.icon as any} size={28} decorative />
            </div>
            <h1>{service.title}</h1>
            <p className="lead">{service.shortDescription}</p>
            <div className="hero-actions">
              <Button to="/request-quote" icon="quote">
                Request a Quote
              </Button>
              <a href={business.phone.tel} className="btn btn-secondary">
                <Icon name="phone" size={18} decorative />
                Call
              </a>
              <a
                href={business.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Icon name="whatsapp" size={18} decorative />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container content-narrow">
          <img
            className="service-image"
            style={{ marginBottom: 'var(--space-8)' }}
            src={serviceImages[service.slug] ?? '/images/plumbing-installations.jpg'}
            alt={`${service.title} plumbing work`}
            loading="lazy"
          />

          {service.whatItCovers.length > 0 && (
            <div className="glass" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
              <h2>What this may include</h2>
              <ul className="check-list">
                {service.whatItCovers.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={16} decorative />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="form-hint" style={{ marginTop: 'var(--space-4)' }}>
                Scope is confirmed for each job. Technical and compliance details are subject to owner review.
              </p>
            </div>
          )}

          {service.commonIssues.length > 0 && (
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <h2>Common situations</h2>
              <ul className="simple-list">
                {service.commonIssues.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {service.processNotes.length > 0 && (
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <h2>Process notes</h2>
              <ol className="numbered-list">
                {service.processNotes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ol>
            </div>
          )}

          {service.faqs.length > 0 && (
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <h2>FAQs</h2>
              <div className="accordion">
                {service.faqs.map((faq, i) => (
                  <details key={i} className="accordion-item">
                    <summary className="accordion-trigger">{faq.question}</summary>
                    <div className="accordion-panel">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div>
              <h2>Related services</h2>
              <div className="card-grid" style={{ marginTop: 'var(--space-4)' }}>
                {related.map((s) => (
                  <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                    <h3>{s.title}</h3>
                    <p>{s.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
