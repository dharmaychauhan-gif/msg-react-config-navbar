import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import MenuItem from "./MenuItem";
import MobileMenu from "./MobileMenu";
import { useCloseOnRouteChange } from "../hooks/useCloseOnRouteChange";
import { navItems, navbarMeta } from "../data/configNavbarData";

export default function ConfigNavbar({
  items = navItems,
  brand = navbarMeta.brand,
  cta = navbarMeta.cta,
  mobileTitle = navbarMeta.mobileTitle,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useCloseOnRouteChange(closeMobile);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", handleViewportChange);
    return () => mq.removeEventListener("change", handleViewportChange);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link
          to={brand.to}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-gray-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white">
            {brand.mark}
          </span>
          <span>{brand.name}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <MenuItem key={item.to} item={item} depth={0} />
          ))}
        </div>

        <div className="hidden items-center lg:flex">
          {cta && (
            <Link
              to={cta.to}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              {cta.label}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden cursor-pointer"
        >
          <Menu size={22} />
        </button>
      </nav>

      <MobileMenu
        items={items}
        title={mobileTitle}
        isOpen={mobileOpen}
        onClose={closeMobile}
      />
    </header>
  );
}
