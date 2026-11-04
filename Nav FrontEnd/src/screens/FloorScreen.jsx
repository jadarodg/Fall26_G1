import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";

// Floor 1 of Billy C. Black. Later this can come from
// GET /api/floors/:floorId/locations
const FLOOR_1 = [
  {
    title: "CLASSROOMS",
    items: [
      { name: "Room 101", detail: "Lecture hall · Seats 60", icon: "room" },
      { name: "Room 104", detail: "Seminar room · Seats 24", icon: "room" },
    ],
  },
  {
    title: "ELEVATORS & STAIRS",
    items: [
      { name: "Main Elevator", detail: "Near the north entrance", icon: "elevator", accessible: true },
      { name: "East Stairwell", detail: "Connects floors 1–3", icon: "stairs" },
    ],
  },
  {
    title: "RESTROOMS & ENTRANCES",
    items: [
      { name: "Restroom", detail: "Across from Room 101", icon: "restroom" },
      { name: "North Entrance", detail: "Main accessible entry", icon: "entrance", accessible: true },
    ],
  },
];

export default function FloorScreen() {
  const { floorId } = useParams();
  const [query, setQuery] = useState("");

  const groups = floorId === "1" ? FLOOR_1 : [];
  const q = query.trim().toLowerCase();

  // Keep only rooms that match the search, and hide groups with no matches
  const visible = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) => !q || `${item.name} ${item.detail}`.toLowerCase().includes(q)
      ),
    }))
    .filter((group) => group.items.length > 0);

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
        {visible.map((group) => (
          <section className="section" key={group.title}>
            <h2 className="section-label">{group.title}</h2>
            <div className="list">
              {group.items.map((item) => (
                <div className="card" key={item.name}>
                  <Icon name={item.icon} className="card-icon" />
                  <span className="card-text">
                    <span className="card-title">{item.name}</span>
                    <span className="card-sub">{item.detail}</span>
                  </span>
                  {item.accessible && <span className="badge">Accessible</span>}
                </div>
              ))}
            </div>
          </section>
        ))}

        {visible.length === 0 && (
          <p className="empty">
            {groups.length === 0
              ? `Floor ${floorId} isn't available yet.`
              : `No rooms match "${query}".`}
          </p>
        )}
      </main>

      <TabBar active="map" />
    </div>
  );
}
