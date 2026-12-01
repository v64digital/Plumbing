import { Link } from '../components/ui/Link';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { getEnabledServices, getEnabledCategories } from '../config/services';

export function Services() {
  const enabled = getEnabledServices();
  const enabledCats = getEnabledCategories();

  return (
    <div className="page-services">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">What we offer</p>
          <h1>Plumbing services</h1>
          <p className="lead">
            Only services confirmed by the owner are listed. Categories that remain disabled will appear
            once availability and any required credentials are verified.
          </p>
        </div>
      </section>

      <section className="section section-sm">
        <div className="container">
          {enabled.length === 0 ? (
            <div className="empty-state glass">
              <Icon name="wrench" size={40} decorative />
              <p>No services have been enabled yet. The owner can confirm which services are offered.</p>
            </div>
          ) : (
            <>
              {enabledCats.map((cat) => {
                const items = enabled.filter((s) => s.categoryId === cat.id);
                if (items.length === 0 && !cat.enabled) return null;
                return (
                  <div key={cat.id} className="service-group" style={{ marginBottom: 'var(--space-12)' }}>
                    <h2 style={{ marginBottom: 'var(--space-2)' }}>{cat.title}</h2>
                    <p className="text-muted" style={{ marginBottom: 'var(--space-6)' }}>
                      {cat.description}
                    </p>
                    <div className="card-grid">
                      {items.map((s) => (
                        <Link key={s.id} to={`/services/${s.slug}`} className="service-card glass">
                          <div className="icon-wrap">
                            <Icon name={s.icon as any} size={20} decorative />
                          </div>
                          <h3>{s.title}</h3>
                          <p>{s.shortDescription}</p>
                          <span className="card-link">
                            Details <Icon name="arrow-right" size={14} decorative />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}

          <div className="glass" style={{ padding: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
            <h3>Looking for something else?</h3>
            <p className="text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              Drainage, heating, bathrooms and specialist work can be enabled once the owner confirms
              they are offered and any regulated credentials are verified.
            </p>
            <Button to="/request-quote" variant="secondary" size="sm">
              Ask about a service
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
