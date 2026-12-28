import { Link } from 'react-router-dom';
import { isStaticPath } from '../../config/navigation';

/**
 * One link component for the whole shell. Router links for React routes,
 * plain <a> for external URLs, mailto: and static files (Progress Tracker).
 */
export default function NavItemLink({ href, children, ...rest }) {
  const plain = !href.startsWith('/') || isStaticPath(href);
  if (plain) {
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} {...rest}>
      {children}
    </Link>
  );
}
