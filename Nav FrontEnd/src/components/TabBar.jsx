import { useNavigate } from "react-router-dom";
import Icon from "./Icon";

// Bottom navigation shared by every screen.
// active is "map", "saved" or "settings".
export default function TabBar({ active }) {
  const navigate = useNavigate();
  const tabs = [
    { id: "map", label: "Map", icon: "map", onClick: () => navigate("/map") },
    { id: "saved", label: "Saved", icon: "bookmark", onClick: () => navigate("/saved") },
    { id: "settings", label: "Settings", icon: "settings", onClick: () => navigate("/settings") },
  ];

  return (
    <>
      <nav className="tabbar" aria-label="Main">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="tab"
            aria-current={tab.id === active ? "page" : undefined}
            onClick={tab.onClick}
          >
            <Icon name={tab.icon} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
