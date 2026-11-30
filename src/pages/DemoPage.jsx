import { useLocation } from "react-router-dom";
import { Compass } from "lucide-react";

function buildBreadcrumbs(pathname) {
  if (pathname === "/") return ["Home"];
  const parts = pathname
    .split("/")
    .filter(Boolean)
    .map((part) =>
      part
        .split("-")
        .filter(Boolean)
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ")
    )
    .filter(Boolean);

  return parts.length ? parts : ["Home"];
}

export default function DemoPage() {
  const { pathname } = useLocation();
  const segments = buildBreadcrumbs(pathname);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Compass className="h-7 w-7" />
      </div>

      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand">
        {segments.join(" / ")}
      </p>

      <h1 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">
        {segments[segments.length - 1]}
      </h1>

      <p className="max-w-md text-sm text-gray-600 sm:text-base">
        Active route:{" "}
        <code className="break-all rounded bg-gray-100 px-2 py-0.5 text-sm font-medium text-gray-800">
          {pathname}
        </code>
      </p>
    </main>
  );
}
