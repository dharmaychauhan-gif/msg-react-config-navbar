import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export function useCloseOnRouteChange(onRouteChange) {
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);
  const callbackRef = useRef(onRouteChange);

  useEffect(() => {
    callbackRef.current = onRouteChange;
  }, [onRouteChange]);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      callbackRef.current();
    }
  }, [pathname]);
}
