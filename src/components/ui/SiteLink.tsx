import type { AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

type SiteLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Internal paths go through the router (keeps the language prefix); anything else is a plain link. */
export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
