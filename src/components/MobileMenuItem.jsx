import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import MenuBadge from "./MenuBadge";
import { useIsActiveTree } from "../hooks/useIsActiveTree";

export default function MobileMenuItem({ item, depth = 0, onNavigate }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const branchActive = useIsActiveTree(item);
  const [expanded, setExpanded] = useState(branchActive);

  const indentPx = 16 + depth * 16;

  if (!hasChildren) {
    return (
      <NavLink
        to={item.to}
        end
        onClick={onNavigate}
        style={{ paddingLeft: `${indentPx}px` }}
        className={({ isActive }) =>
          `flex items-center border-l-2 py-2.5 pr-4 text-sm font-medium transition-colors ${
            isActive
              ? "border-brand bg-brand-soft text-brand"
              : "border-transparent text-gray-700 hover:bg-gray-50"
          }`
        }
      >
        <span>{item.label}</span>
        <MenuBadge label={item.badge} className="ml-2" />
      </NavLink>
    );
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        style={{ paddingLeft: `${indentPx}px` }}
        className={`flex w-full items-center justify-between border-l-2 py-2.5 pr-4 text-sm font-medium transition-colors cursor-pointer ${
          branchActive
            ? "border-brand text-brand"
            : "border-transparent text-gray-700 hover:bg-gray-50"
        }`}
      >
        <span className="flex items-center">
          <span>{item.label}</span>
          <MenuBadge label={item.badge} className="ml-2" />
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-gray-400 transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="bg-gray-50/40">
          {item.children.map((child) => (
            <MobileMenuItem
              key={child.to}
              item={child}
              depth={depth + 1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
