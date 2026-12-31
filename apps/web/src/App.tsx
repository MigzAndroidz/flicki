import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { IconsPage } from "./pages/IconsPage";
import { DocsPage } from "./pages/DocsPage";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const params = new URLSearchParams(window.location.search);
    const q = params.get("theme");
    if (q === "dark" || q === "light") return q;
    const saved = window.localStorage.getItem("flicki-theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("flicki-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleSound = () => setSoundEnabled((s) => !s);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />
        <Routes>
          <Route
            path="/"
            element={<HomePage soundEnabled={soundEnabled} onToggleSound={toggleSound} />}
          />
          <Route
            path="/icons"
            element={
              <IconsPage
                theme={theme}
                onToggleTheme={toggleTheme}
                soundEnabled={soundEnabled}
                onToggleSound={toggleSound}
              />
            }
          />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
