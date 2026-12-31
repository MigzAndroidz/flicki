import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { IconsPage } from "./pages/IconsPage";
import { DocsPage } from "./pages/DocsPage";

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="top-hatch" aria-hidden="true" />
        <Navbar
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
        />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((s) => !s)}
              />
            }
          />
          <Route path="/icons" element={<IconsPage soundEnabled={soundEnabled} />} />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
