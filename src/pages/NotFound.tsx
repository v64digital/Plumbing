import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <section className="section">
      <div className="container text-center">
        <h1>Page not found</h1>
        <p className="lead">The page you requested does not exist or has moved.</p>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 'var(--space-6)' }}>
          <Button to="/">Home</Button>
          <Button to="/services" variant="secondary">
            Services
          </Button>
          <Button to="/contact" variant="ghost">
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}
