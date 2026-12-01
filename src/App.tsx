import { useState, useEffect, type ReactNode } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileDock } from './components/layout/MobileDock';
import { getCurrentPath, matchRoute } from './utils/router';
import { business } from './config/business';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { Projects } from './pages/Projects';
import { Process } from './pages/Process';
import { FAQs } from './pages/FAQs';
import { Contact } from './pages/Contact';
import { Quote } from './pages/Quote';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { NotFound } from './pages/NotFound';
import { Areas } from './pages/Areas';
import { Blog } from './pages/Blog';

import './styles/global.css';
import './styles/glass.css';
import './styles/layout.css';
import './App.css';

function getTitle(path: string): string {
  if (path === '/' || path === '') return `${business.name} | Professional Plumbing`;
  if (path === '/about') return `About | ${business.name}`;
  if (path === '/services') return `Services | ${business.name}`;
  if (path === '/projects') return `Projects | ${business.name}`;
  if (path === '/process') return `Process | ${business.name}`;
  if (path === '/faqs') return `FAQs | ${business.name}`;
  if (path === '/contact') return `Contact | ${business.name}`;
  if (path === '/request-quote') return `Request a Quote | ${business.name}`;
  if (path === '/privacy') return `Privacy | ${business.name}`;
  if (path === '/terms') return `Terms | ${business.name}`;
  if (path === '/areas') return `Areas | ${business.name}`;
  if (path === '/blog') return `Insights | ${business.name}`;
  if (matchRoute('/services/:slug', path)) return `Service | ${business.name}`;
  return `Not found | ${business.name}`;
}

function renderRoute(path: string): ReactNode {
  if (path === '/' || path === '') return <Home />;
  if (path === '/about') return <About />;
  if (path === '/services') return <Services />;
  if (path === '/projects') return <Projects />;
  if (path === '/process') return <Process />;
  if (path === '/faqs') return <FAQs />;
  if (path === '/contact') return <Contact />;
  if (path === '/request-quote') return <Quote />;
  if (path === '/privacy') return <Privacy />;
  if (path === '/terms') return <Terms />;
  if (path === '/areas') return <Areas />;
  if (path === '/blog') return <Blog />;

  const serviceMatch = matchRoute('/services/:slug', path);
  if (serviceMatch) {
    return <ServiceDetail slug={serviceMatch.params.slug} />;
  }

  return <NotFound />;
}

export default function App() {
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPop = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getTitle(path);
    
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      'content',
      `${business.name} — professional plumbing services. Call ${business.phone.display} or request a quote.`
    );
  }, [path]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="main-content page-with-dock">
        {renderRoute(path)}
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
