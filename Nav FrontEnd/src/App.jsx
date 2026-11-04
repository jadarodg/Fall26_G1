import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import HomeScreen from "./HomeScreen";
import BuildingScreen from "./screens/BuildingScreen";
import FloorScreen from "./screens/FloorScreen";
import SettingsScreen from "./screens/SettingsScreen";
import "./screens.css";

// Home screen buttons -> page paths. Anything missing shows "Coming soon".
const HOME_ROUTES = {
  building: "/building",
  settings: "/settings",
};

function Home() {
  const navigate = useNavigate();

  function onNavigate(route) {
    const path = HOME_ROUTES[route];
    if (!path) return false;
    navigate(path);
    return true;
  }

  return <HomeScreen onNavigate={onNavigate} />;
}

// Start each new screen at the top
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
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/building" element={<BuildingScreen />} />
        <Route path="/floor/:floorId" element={<FloorScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
