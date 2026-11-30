import { useEffect } from "react";
import { X } from "lucide-react";
import MobileMenuItem from "./MobileMenuItem";

export default function MobileMenu({ items, title, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-200 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label={title}
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto bg-white shadow-xl transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0 visible" : "-translate-x-full invisible"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3.5">
          <span className="text-base font-bold text-gray-900">{title}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="py-2">
          {items.map((item) => (
            <MobileMenuItem
              key={item.to}
              item={item}
              depth={0}
              onNavigate={onClose}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}
