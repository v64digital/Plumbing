import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';

const steps = [
  {
    title: 'Share the issue or goal',
    text: 'Describe what you need — a repair, installation or assessment. Photos help when relevant.',
  },
  {
    title: 'Clarify details and options',
    text: 'We discuss the situation, practical approaches and any constraints so expectations are aligned.',
  },
  {
    title: 'Agree scope and timing',
    text: 'Work proceeds only after the scope is understood and agreed. Timing is confirmed case by case.',
  },
  {
    title: 'Complete the work carefully',
    text: 'We aim for careful, tidy work with clear communication during the job.',
  },
  {
    title: 'Review and follow-up',
    text: 'Opportunity to review the outcome and raise any questions about the completed work.',
  },
];

export function Process() {
  return (
    <div className="page-process">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">How it works</p>
          <h1>Our process</h1>
          <p className="lead">
            A straightforward path from first contact to completed work. Wording below is proposed and
            subject to owner review. No response-time guarantees are stated.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <ol className="process-detail">
            {steps.map((s, i) => (
              <li key={i} className="glass">
                <span className="step-num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="final-cta glass" style={{ marginTop: 'var(--space-10)' }}>
            <h2>Start with a quote request</h2>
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
