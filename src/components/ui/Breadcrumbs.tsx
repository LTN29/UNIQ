import { SiteLink } from './SiteLink';

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-10 font-mono text-xs uppercase tracking-widest text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <SiteLink href={item.href} className="hover:text-brand-red transition-colors">
                {item.label}
              </SiteLink>
            ) : (
              <span className="text-graphite">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
