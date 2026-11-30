export const navbarMeta = {
  brand: {
    name: "Gridline",
    mark: "G",
    to: "/",
  },
  cta: {
    label: "Get Started",
    to: "/pricing",
  },
  mobileTitle: "Menu",
};

// Nested nav config: { label, to, badge?, children? }
// Supports arbitrary nesting depth; MenuItem handles recursion.
export const navItems = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Products",
    to: "/products",
    children: [
      {
        label: "Software",
        to: "/products/software",
        badge: "New",
        children: [
          {
            label: "Web Apps",
            to: "/products/software/web-apps",
            children: [
              { label: "E-Commerce", to: "/products/software/web-apps/ecommerce" },
              { label: "CRM Suite", to: "/products/software/web-apps/crm", badge: "Hot" },
              { label: "Analytics", to: "/products/software/web-apps/analytics" },
            ],
          },
          {
            label: "Mobile Apps",
            to: "/products/software/mobile-apps",
            children: [
              { label: "iOS", to: "/products/software/mobile-apps/ios" },
              { label: "Android", to: "/products/software/mobile-apps/android" },
            ],
          },
          { label: "Desktop Client", to: "/products/software/desktop" },
        ],
      },
      {
        label: "Infrastructure",
        to: "/products/infrastructure",
        children: [
          { label: "Managed Servers", to: "/products/infrastructure/servers" },
          { label: "Edge Network", to: "/products/infrastructure/networking" },
        ],
      },
      { label: "Cloud Storage", to: "/products/cloud", badge: "Popular" },
    ],
  },
  {
    label: "Solutions",
    to: "/solutions",
    children: [
      { label: "Enterprise", to: "/solutions/enterprise" },
      { label: "Startups", to: "/solutions/startups", badge: "Free Tier" },
      { label: "Education", to: "/solutions/education" },
    ],
  },
  {
    label: "Resources",
    to: "/resources",
    children: [
      {
        label: "Documentation",
        to: "/resources/docs",
        children: [
          { label: "Quickstart", to: "/resources/docs/quickstart" },
          {
            label: "API Reference",
            to: "/resources/docs/api",
            children: [
              { label: "REST Endpoints", to: "/resources/docs/api/rest" },
              { label: "Webhooks", to: "/resources/docs/api/webhooks" },
            ],
          },
        ],
      },
      { label: "Blog", to: "/resources/blog", badge: "Updated" },
      { label: "Community", to: "/resources/community" },
    ],
  },
  {
    label: "Pricing",
    to: "/pricing",
  },
  {
    label: "Contact",
    to: "/contact",
  },
];
