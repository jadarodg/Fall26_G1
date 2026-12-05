import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import RoomRow from "../components/RoomRow";
import useLocations from "../lib/useLocations";
import { useSavedRooms } from "../lib/storage";

export default function SavedScreen() {
  const { locations } = useLocations();
  const { saved } = useSavedRooms();
  const rooms = saved
    .map((id) => locations.find((loc) => loc.id === id))
    .filter(Boolean);

  return (
    <div className="screen">
      <header className="hero">
        <div className="hero-top">
          <span className="brand">ASU</span>
          <span className="hero-label">CAMPUS MAP</span>
        </div>
        <h1 className="hero-title">Saved</h1>
        <p className="hero-tag">Rooms you want to find again.</p>
      </header>

      <main className="content">
        {rooms.length > 0 ? (
          <div className="list">
            {rooms.map((loc) => (
              <RoomRow key={loc.id} loc={loc} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="bookmark" size={28} />
            <p>No saved rooms yet.</p>
            <p className="empty-hint">
              Open a room and tap <strong>Save room</strong>. Try{" "}
              <Link to="/floor/1" className="link">Floor 1</Link>.
            </p>
          </div>
        )}
      </main>

      <TabBar active="saved" />
    </div>
  );
}
