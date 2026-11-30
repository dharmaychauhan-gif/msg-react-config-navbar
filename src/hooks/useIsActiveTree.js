import { matchPath, useLocation } from "react-router-dom";

function matchesBranch(item, pathname) {
  if (item.to && matchPath({ path: item.to, end: true }, pathname)) {
    return true;
  }
  return Boolean(item.children?.some((child) => matchesBranch(child, pathname)));
}

// Checks whether this item or any nested child matches the active route
export function useIsActiveTree(item) {
  const { pathname } = useLocation();
  return matchesBranch(item, pathname);
}
