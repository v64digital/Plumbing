import { Link } from '../ui/Link';
import { Icon, type IconName } from '../ui/Icon';
import { dockItems } from '../../config/navigation';
import { getCurrentPath } from '../../utils/router';
import { useEffect, useState } from 'react';

export function MobileDock() {
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPop = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <ul className="dock-list">
        {dockItems.map((item) => {
          const isActive =
            item.type === 'route' &&
            (item.path === path || (item.path !== '/' && path.startsWith(item.path)));
          const isCenter = item.id === 'home';

          const content = (
            <>
              <span className={`dock-icon ${isCenter ? 'center' : ''}`}>
                <Icon name={item.icon as IconName} size={isCenter ? 22 : 20} decorative className={`dock-svg dock-svg--${item.icon}`} />
              </span>
              <span className="dock-label">{item.label}</span>
            </>
          );

          return (
            <li key={item.id} className={isCenter ? 'dock-center' : ''}>
              {item.type === 'route' ? (
                <Link
                  to={item.path}
                  className={`dock-item ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {content}
                </Link>
              ) : (
                <a
                  href={item.path}
                  className="dock-item"
                  target={item.type === 'external' ? '_blank' : undefined}
                  rel={item.type === 'external' ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
