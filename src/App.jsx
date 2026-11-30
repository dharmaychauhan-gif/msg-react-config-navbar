import { BrowserRouter, Route, Routes } from "react-router-dom";
import ConfigNavbar from "./components/ConfigNavbar";
import DemoPage from "./pages/DemoPage";
import { navItems } from "./data/configNavbarData";

function flattenPaths(items) {
  const result = [];
  for (const item of items) {
    if (item.to) result.push(item.to);
    if (item.children?.length) {
      result.push(...flattenPaths(item.children));
    }
  }
  return [...new Set(result)];
}

export default function App() {
  const routes = flattenPaths(navItems);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <ConfigNavbar items={navItems} />
        <Routes>
          {routes.map((path) => (
            <Route key={path} path={path} element={<DemoPage />} />
          ))}
          <Route path="*" element={<DemoPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
