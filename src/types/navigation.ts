export type NavigationItem = {
  label: string;
  /** Path inside the site ('/products') or a section of the home page ('/#about'). */
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  links: NavigationItem[];
};
