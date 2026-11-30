import { useEffect } from "react";

export function useOutsideDismiss(ref, active, onDismiss) {
  useEffect(() => {
    if (!active) return;

    const handleEvent = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onDismiss();
      }
    };

    document.addEventListener("mousedown", handleEvent);
    document.addEventListener("focusin", handleEvent);
    return () => {
      document.removeEventListener("mousedown", handleEvent);
      document.removeEventListener("focusin", handleEvent);
    };
  }, [ref, active, onDismiss]);
}
