import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PlayerProvider } from "./context/PlayerContext";
import { Hud } from "./components/Hud";
import { Footer } from "./components/Footer";
import { ToastStack } from "./components/ToastStack";
import { Landing } from "./pages/Landing";
import { Boot } from "./pages/Boot";
import { ModuleMap } from "./pages/ModuleMap";
import { Decoder } from "./pages/Decoder";
import { Toolkit } from "./pages/Toolkit";
import { Awards } from "./pages/Awards";
import { CourseInfo } from "./pages/CourseInfo";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <PlayerProvider>
        <div className="app-shell">
          <div className="cabinet-frame" aria-hidden="true" />
          <ScrollToTop />
          <Hud />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/boot" element={<Boot />} />
            <Route path="/map" element={<ModuleMap />} />
            <Route path="/decode" element={<Decoder />} />
            <Route path="/toolkit" element={<Toolkit />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/course" element={<CourseInfo />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
          <ToastStack />
        </div>
      </PlayerProvider>
    </BrowserRouter>
  );
}
