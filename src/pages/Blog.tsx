import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function Blog() {
  return (
    <section className="section">
      <div className="container">
        <h1>Insights</h1>
        <div className="empty-state glass">
          <Icon name="clipboard" size={40} decorative />
          <p>
            Blog listing and article templates are available. Draft articles remain hidden until the
            owner approves publication. No invented content is shown.
          </p>
          <Button to="/" variant="secondary">
            Home
          </Button>
        </div>
      </div>
    </section>
  );
}
