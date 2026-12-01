import { Link } from '../components/ui/Link';
import { business } from '../config/business';

export function Terms() {
  return (
    <section className="section">
      <div className="container content-narrow">
        <h1>Terms of use</h1>
        <p className="badge badge-warn" style={{ marginBottom: 'var(--space-6)' }}>
          Template — for owner / legal review. Not final advice.
        </p>
        <p>
          These are placeholder website terms for {business.name}. They must be reviewed and completed by
          the business owner or their legal adviser. No jurisdiction or governing law is assumed.
        </p>
        <h2>Website purpose</h2>
        <p>
          This site provides information about plumbing services and a way to request contact. It does not
          form a contract for work. Any agreement for services is made separately.
        </p>
        <h2>Accuracy</h2>
        <p>
          Content is provided in good faith. Service availability, credentials and policies are only shown
          when confirmed. The owner is responsible for keeping information accurate.
        </p>
        <h2>Limitation</h2>
        <p>
          To the extent permitted by applicable law, the business is not liable for decisions made solely
          on the basis of website content. Professional advice should be sought where needed.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be raised via the published phone or WhatsApp number once the
          owner confirms preferred channels for formal correspondence.
        </p>
        <p style={{ marginTop: 'var(--space-8)' }}>
          <Link to="/">Return home</Link>
        </p>
      </div>
    </section>
  );
}
