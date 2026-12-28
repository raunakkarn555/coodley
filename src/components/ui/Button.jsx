import { Link } from 'react-router-dom';

const VARIANT_CLASS = {
  primary: 'btn-primary',
  nav: 'btn-nav',
  donate: 'btn-donate',
  ghost: 'btn-ghost',
};

/**
 * Thin wrapper around the existing button/link visual classes
 * (.btn-primary / .btn-nav / .btn-donate / .btn-ghost from tokens.css /
 * global.css) so new pages stay visually identical without re-declaring
 * styles. Renders an internal <Link> for local hrefs, a plain <a> for
 * external / mailto / static-file links.
 */
export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  icon,
  ...rest
}) {
  const classes = `${VARIANT_CLASS[variant] || VARIANT_CLASS.primary} ${className}`.trim();
  const isInternal = href && href.startsWith('/') && !href.match(/\.[a-z0-9]+$/i);

  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...rest}>
        {content}
      </button>
    );
  }

  if (isInternal) {
    return (
      <Link to={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
