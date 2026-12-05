import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import RoomRow from "../components/RoomRow";
import FloorMap from "../components/FloorMap";
import useLocations from "../lib/useLocations";
import { searchLocations } from "../lib/locations";
import { useSavedRooms } from "../lib/storage";

// Order the groups are shown in
const GROUPS = [
  { title: "CLASSROOMS", types: ["ROOM"] },
  { title: "OTHER SPACES", types: ["AUDITORIUM", "STUDENT_AREA"] },
];

export default function FloorScreen() {
  const { floorId } = useParams();
  const [query, setQuery] = useState("");
  const { locations, loading } = useLocations();
  const { isSaved } = useSavedRooms();

  const onFloor = floorId === "1" ? locations : [];
  const matches = searchLocations(onFloor, query.trim());
  const groups = GROUPS.map((group) => ({
    ...group,
    items: matches.filter((loc) => group.types.includes(loc.type)),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="screen">
      <header className="hero hero--navy hero--sticky">
        <div className="hero-row">
          <Link to="/building" className="back" aria-label="Back to building">
            <Icon name="back" size={22} />
          </Link>
          <span className="hero-kicker">BILLY C. BLACK</span>
        </div>
        <h1 className="hero-title">Floor {floorId}</h1>
        <label className="search">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Search rooms on this floor"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search rooms on this floor"
          />
        </label>
      </header>

      <main className="content">
        {floorId === "1" && !query.trim() && (
          <section className="section">
            <h2 className="section-label">FLOOR PLAN</h2>
            <FloorMap />
          </section>
        )}

        {groups.map((group) => (
          <section className="section" key={group.title}>
            <h2 className="section-label">{group.title}</h2>
            <div className="list">
              {group.items.map((loc) => (
                <RoomRow key={loc.id} loc={loc} saved={isSaved(loc.id)} />
              ))}
            </div>
          </section>
        ))}

        {groups.length === 0 && !loading && (
          <p className="empty">
            {floorId !== "1"
              ? `Floor ${floorId} isn't available yet.`
              : `No rooms match "${query}".`}
          </p>
        )}
      </main>

      <TabBar active="map" />
    </div>
  );
}
