import { useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { business } from '../config/business';
import { getEnabledServices } from '../config/services';

type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  category: string;
  serviceId: string;
  description: string;
  urgency: string;
  name: string;
  phone: string;
  email: string;
  postcode: string;
  preferredContact: string;
  consent: boolean;
}

const initial: FormData = {
  category: '',
  serviceId: '',
  description: '',
  urgency: 'flexible',
  name: '',
  phone: '',
  email: '',
  postcode: '',
  preferredContact: 'phone',
  consent: false,
};

export function Quote() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [handoffReady, setHandoffReady] = useState(false);

  const services = getEnabledServices();

  const update = (field: keyof FormData, value: string | boolean) => {
    setData((d) => ({ ...d, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validateStep = (s: Step): boolean => {
    const next: typeof errors = {};
    if (s === 1 && !data.category && !data.serviceId) {
      next.category = 'Please select a category or service.';
    }
    if (s === 2 && data.description.trim().length < 10) {
      next.description = 'Please provide a bit more detail (at least 10 characters).';
    }
    if (s === 4) {
      if (!data.name.trim()) next.name = 'Name is required.';
      if (!data.phone.trim()) next.phone = 'Phone is required.';
      if (!data.consent) next.consent = 'Please confirm you are happy for us to contact you about this enquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) return;
    if (step < 5) setStep((step + 1) as Step);
  };

  const back = () => {
    if (step > 1) setStep((step - 1) as Step);
  };

  const handleReview = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    setStep(5);
    setHandoffReady(true);
  };

  const selectedService = services.find((s) => s.id === data.serviceId);

  const summaryText = [
    `Quote enquiry — ${business.name}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    data.postcode ? `Postcode/area: ${data.postcode}` : null,
    `Preferred contact: ${data.preferredContact}`,
    `Category/service: ${selectedService?.title || data.category || 'General'}`,
    `Urgency: ${data.urgency}`,
    `Description: ${data.description}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `${business.whatsapp.url}?text=${encodeURIComponent(summaryText)}`;
  const mailtoBody = encodeURIComponent(summaryText);
  const mailtoUrl = business.email
    ? `mailto:${business.email}?subject=${encodeURIComponent(`Quote enquiry — ${business.name}`)}&body=${mailtoBody}`
    : '';

  return (
    <div className="page-quote">
      <section className="section">
        <div className="container content-narrow">
          <p className="hero-eyebrow">Enquiry</p>
          <h1>Request a quote</h1>
          <p className="lead">
            Multi-step form. Your details stay on this device until you choose how to send them.
            No automatic submission or fake success message.
          </p>

          
          <div className="quote-progress" aria-label={`Step ${step} of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={`prog-dot ${n <= step ? 'active' : ''}`} />
            ))}
          </div>

          {step === 1 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>1. Service</h2>
              <p className="form-hint">Select a confirmed service or a general category.</p>
              <div className="form-field">
                <label className="form-label" htmlFor="service">
                  Service
                </label>
                <select
                  id="service"
                  className="form-select"
                  value={data.serviceId}
                  onChange={(e) => update('serviceId', e.target.value)}
                >
                  <option value="">General enquiry</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="category">
                  Or describe category
                </label>
                <input
                  id="category"
                  className="form-input"
                  placeholder="e.g. bathroom, leak, installation"
                  value={data.category}
                  onChange={(e) => update('category', e.target.value)}
                />
                {errors.category && <p className="form-error">{errors.category}</p>}
              </div>
              <Button onClick={next}>Continue</Button>
            </div>
          )}

          {step === 2 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>2. Details</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="description">
                  Describe the issue or project
                </label>
                <textarea
                  id="description"
                  className="form-textarea"
                  value={data.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="What needs attention? Any relevant details help."
                />
                {errors.description && <p className="form-error">{errors.description}</p>}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="secondary" onClick={back}>
                  Back
                </Button>
                <Button onClick={next}>Continue</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="glass" style={{ padding: 'var(--space-6)' }}>
              <h2>3. Timing</h2>
              <p className="form-hint">We do not promise emergency response times. Select the best fit.</p>
              <div className="form-field">
                <label className="form-label" htmlFor="urgency">
                  Preferred timing
                </label>
                <select
                  id="urgency"
                  className="form-select"
                  value={data.urgency}
                  onChange={(e) => update('urgency', e.target.value)}
                >
                  <option value="flexible">Flexible / no rush</option>
                  <option value="soon">Within the next week or so</option>
                  <option value="urgent">As soon as practical</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="secondary" onClick={back}>
                  Back
                </Button>
                <Button onClick={next}>Continue</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form className="glass" style={{ padding: 'var(--space-6)' }} onSubmit={handleReview}>
              <h2>4. Your details</h2>
              <div className="form-field">
                <label className="form-label" htmlFor="name">
                  Name *
                </label>
                <input
                  id="name"
                  className="form-input"
                  value={data.name}
                  onChange={(e) => update('name', e.target.value)}
                  autoComplete="name"
                  required
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="phone">
                  Phone *
                </label>
                <input
                  id="phone"
                  className="form-input"
                  type="tel"
                  value={data.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  autoComplete="tel"
                  required
                />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="email">
                  Email (optional)
                </label>
                <input
                  id="email"
                  className="form-input"
                  type="email"
                  value={data.email}
                  onChange={(e) => update('email', e.target.value)}
                  autoComplete="email"
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="postcode">
                  Postcode / area (optional)
                </label>
                <input
                  id="postcode"
                  className="form-input"
                  value={data.postcode}
                  onChange={(e) => update('postcode', e.target.value)}
                  autoComplete="postal-code"
                />
                <p className="form-hint">Not a guarantee of service area coverage.</p>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="preferred">
                  Preferred contact method
                </label>
                <select
                  id="preferred"
                  className="form-select"
                  value={data.preferredContact}
                  onChange={(e) => update('preferredContact', e.target.value)}
                >
                  <option value="phone">Phone</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </div>
              <div className="form-field">
                <label style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                  <input
                    type="checkbox"
                    checked={data.consent}
                    onChange={(e) => update('consent', e.target.checked)}
                  />
                  <span>
                    I am happy to be contacted about this enquiry using the details I have provided.
                  </span>
                </label>
                {errors.consent && <p className="form-error">{errors.consent}</p>}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button type="button" variant="secondary" onClick={back}>
                  Back
                </Button>
                <Button type="submit">Review</Button>
              </div>
            </form>
          )}

          {step === 5 && handoffReady && (
            <div className="glass glass-strong" style={{ padding: 'var(--space-6)' }}>
              <h2>5. Review & send</h2>
              <p>
                This site does not store or automatically submit your enquiry. Choose how you would like to
                send the details:
              </p>
              <pre
                className="quote-summary"
                style={{
                  background: 'rgba(0,0,0,0.25)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-sm)',
                  whiteSpace: 'pre-wrap',
                  margin: 'var(--space-5) 0',
                }}
              >
                {summaryText}
              </pre>
              <div className="hero-actions" style={{ flexWrap: 'wrap' }}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Icon name="whatsapp" size={18} decorative />
                  Send via WhatsApp
                </a>
                {mailtoUrl && (
                  <a href={mailtoUrl} className="btn btn-secondary">
                    <Icon name="mail" size={18} decorative />
                    Email {business.email}
                  </a>
                )}
                <a href={business.phone.tel} className="btn btn-secondary">
                  <Icon name="phone" size={18} decorative />
                  Call {business.phone.display}
                </a>
                <Button variant="ghost" onClick={() => setStep(4)}>
                  Edit details
                </Button>
              </div>
              <p className="form-hint" style={{ marginTop: 'var(--space-5)' }}>
                Opening WhatsApp, your email app, or the phone dialler hands the message to you. No
                backend delivery is claimed by this website.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
