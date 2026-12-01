import { Button } from '../components/ui/Button';

const generalFaqs = [
  {
    q: 'How do I request a quote?',
    a: 'Use the Request a Quote form, call the listed number, or message via WhatsApp. Provide a clear description of the work so we can discuss options.',
  },
  {
    q: 'Do you offer emergency call-outs?',
    a: 'Emergency availability and hours are confirmed by the owner. Contact us to discuss urgency; we do not publish unverified response-time promises.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'Service areas will be listed once the owner confirms them. Until then, please ask when you get in touch.',
  },
  {
    q: 'Are you Gas Safe registered / licensed for regulated work?',
    a: 'Any regulated qualifications (including gas work) are shown only when the owner confirms them. Services that require credentials remain hidden until verified.',
  },
  {
    q: 'How are prices determined?',
    a: 'Pricing, call-out fees and estimate policy are set by the owner. We discuss scope before committing to work. No fixed prices are published without confirmation.',
  },
  {
    q: 'Do you provide warranties?',
    a: 'Warranty or guarantee wording is published only when the owner supplies approved text. Ask about cover for the specific work under discussion.',
  },
];

export function FAQs() {
  return (
    <div className="page-faqs">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">Help</p>
          <h1>Frequently asked questions</h1>
          <p className="lead">
            General answers based on confirmed information only. Service-specific FAQs appear on individual service pages.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container content-narrow">
          <div className="accordion">
            {generalFaqs.map((faq, i) => (
              <details key={i} className="accordion-item">
                <summary className="accordion-trigger">{faq.q}</summary>
                <div className="accordion-panel">{faq.a}</div>
              </details>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-10)', textAlign: 'center' }}>
            <p className="text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              Still have a question?
            </p>
            <Button to="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
