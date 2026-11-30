import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import MenuBadge from "./MenuBadge";
import { useIsActiveTree } from "../hooks/useIsActiveTree";
import { useCloseOnRouteChange } from "../hooks/useCloseOnRouteChange";
import { useOutsideDismiss } from "../hooks/useOutsideDismiss";

export default function MenuItem({ item, depth = 0, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [flipLeft, setFlipLeft] = useState(false);

  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const hoverTimer = useRef(null);
  const openedViaHover = useRef(false);

  const isTopLevel = depth === 0;
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const branchActive = useIsActiveTree(item);

  const closeMenu = () => {
    clearTimeout(hoverTimer.current);
    openedViaHover.current = false;
    setOpen(false);
  };

  useCloseOnRouteChange(closeMenu);
  useOutsideDismiss(wrapperRef, open, closeMenu);

  useEffect(() => {
    return () => clearTimeout(hoverTimer.current);
  }, []);

  // Flip dropdowns to the left if opening rightwards would clip the viewport
  useLayoutEffect(() => {
    if (!open || !wrapperRef.current) return;

    const triggerRect = wrapperRef.current.getBoundingClientRect();
    const panelWidth = panelRef.current?.offsetWidth || 230;
    const edgePadding = 12;

    if (isTopLevel) {
      setFlipLeft(triggerRect.left + panelWidth + edgePadding > window.innerWidth);
    } else {
      setFlipLeft(triggerRect.right + panelWidth + edgePadding > window.innerWidth);
    }
  }, [open, isTopLevel]);

  const handlePointerEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    if (!open) {
      openedViaHover.current = true;
      setOpen(true);
    }
  };

  // Slight delay prevents flicker when moving cursor across the gap into a submenu
  const handlePointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      openedViaHover.current = false;
      setOpen(false);
    }, 120);
  };

  const handleTriggerClick = () => {
    if (open && openedViaHover.current) {
      openedViaHover.current = false;
      return;
    }
    openedViaHover.current = false;
    setOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    closeMenu();
    onNavigate?.();
  };

  const getDirectMenuControls = () => {
    const innerList = panelRef.current?.firstElementChild;
    if (!innerList) return [];
    return Array.from(innerList.children)
      .map((el) => (el.matches("a, button") ? el : el.querySelector(":scope > a, :scope > button")))
      .filter(Boolean);
  };

  const focusFirstChild = () => {
    requestAnimationFrame(() => {
      getDirectMenuControls()[0]?.focus();
    });
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openedViaHover.current = false;
      setOpen((prev) => {
        const next = !prev;
        if (next) focusFirstChild();
        return next;
      });
    } else if (
      (isTopLevel && e.key === "ArrowDown") ||
      (!isTopLevel && !flipLeft && e.key === "ArrowRight") ||
      (!isTopLevel && flipLeft && e.key === "ArrowLeft")
    ) {
      e.preventDefault();
      openedViaHover.current = false;
      setOpen(true);
      focusFirstChild();
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
      triggerRef.current?.focus();
    }
  };

  const handlePanelKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const controls = getDirectMenuControls();
      const idx = controls.indexOf(document.activeElement);
      if (idx !== -1) {
        e.preventDefault();
        e.stopPropagation();
        const nextIdx =
          e.key === "ArrowDown"
            ? (idx + 1) % controls.length
            : (idx - 1 + controls.length) % controls.length;
        controls[nextIdx]?.focus();
      }
    } else if (
      e.key === "Escape" ||
      (!isTopLevel && ((flipLeft && e.key === "ArrowRight") || (!flipLeft && e.key === "ArrowLeft")))
    ) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
      triggerRef.current?.focus();
    }
  };

  if (!hasChildren) {
    return (
      <NavLink
        to={item.to}
        end
        onClick={handleLinkClick}
        className={({ isActive }) => {
          const base =
            "flex items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors";
          if (isTopLevel) {
            return `${base} ${isActive ? "text-brand" : "text-gray-700 hover:text-brand"}`;
          }
          return `${base} mx-1 ${
            isActive
              ? "bg-brand-soft text-brand"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          }`;
        }}
      >
        <span>{item.label}</span>
        <MenuBadge label={item.badge} className="ml-1.5" />
      </NavLink>
    );
  }

  const panelPosition = isTopLevel
    ? flipLeft
      ? "right-0 top-full pt-1.5"
      : "left-0 top-full pt-1.5"
    : flipLeft
      ? "right-full top-0 pr-1.5"
      : "left-full top-0 pl-1.5";

  return (
    <div
      ref={wrapperRef}
      className={`relative ${isTopLevel ? "" : "px-1"}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        className={`flex w-full items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
          isTopLevel
            ? branchActive
              ? "text-brand"
              : "text-gray-700 hover:text-brand"
            : branchActive
              ? "bg-brand-soft/60 text-brand"
              : open
                ? "bg-gray-50 text-gray-900"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
        }`}
      >
        <span>{item.label}</span>
        <MenuBadge label={item.badge} className="ml-1" />
        {isTopLevel ? (
          <ChevronDown
            size={15}
            className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          />
        ) : (
          <ChevronRight size={15} className="ml-auto text-gray-400" />
        )}
      </button>

      {open && (
        <div
          ref={panelRef}
          role="menu"
          onKeyDown={handlePanelKeyDown}
          className={`absolute z-50 ${panelPosition}`}
        >
          <div className="min-w-[220px] rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
            {item.children.map((child) => (
              <MenuItem
                key={child.to}
                item={child}
                depth={depth + 1}
                onNavigate={handleLinkClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
