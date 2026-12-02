import { Button } from '../components/ui/Button';

const projectImages = [
  { src: '/images/plumbing-installations.jpg', alt: 'Plumbing installation work' },
  { src: '/images/plumbing-bathroom.png', alt: 'Bathroom plumbing work' },
  { src: '/images/plumbing-pipework.png', alt: 'Pipework installation' },
  { src: '/images/plumbing-cylinder.png', alt: 'Hot water cylinder work' },
  { src: '/images/plumbing-drain.png', alt: 'Drainage work' },
  { src: '/images/plumbing-shower.jpg', alt: 'Shower plumbing work' },
];

export function Projects() {
  return (
    <div className="page-projects">
      <section className="section">
        <div className="container">
          <p className="hero-eyebrow">Gallery</p>
          <h1>Projects</h1>
          <p className="lead">
            A selection of plumbing work imagery. Customer names, locations and project details are not invented.
          </p>
        </div>
      </section>
      <section className="section section-sm">
        <div className="container">
          <div className="card-grid">
            {projectImages.map((image) => (
              <div key={image.src} className="glass project-image-card">
                <img src={image.src} alt={image.alt} loading="lazy" />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/request-quote" variant="secondary">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
