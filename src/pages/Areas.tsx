import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { hasServiceAreas, business } from '../config/business';

export function Areas() {
  if (!hasServiceAreas()) {
    return (
      <section className="section">
        <div className="container">
          <h1>Areas served</h1>
          <div className="empty-state glass">
            <Icon name="location" size={40} decorative />
            <p>
              Service areas, cities and postcodes will be listed once the owner confirms them.
              Please ask when you contact us.
            </p>
            <Button to="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1>Areas served</h1>
        <ul>
          {business.serviceAreas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
