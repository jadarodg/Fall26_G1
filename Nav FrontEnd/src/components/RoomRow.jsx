import { Link } from "react-router-dom";
import Icon from "./Icon";
import { hasMarker, typeLabel } from "../lib/locations";

function iconFor(type) {
  return type === "ROOM" ? "room" : type === "AUDITORIUM" ? "building" : "floor";
}

// One tappable room in a list. Opens the room page.
export default function RoomRow({ loc, saved }) {
  return (
    <Link to={`/room/${loc.id}`} className="card">
      <Icon name={iconFor(loc.type)} className="card-icon" />
      <span className="card-text">
        <span className="card-title">{loc.name}</span>
        <span className="card-sub">
          {typeLabel(loc.type)} · Floor 1
          {hasMarker(loc.id) ? "" : " · No map marker yet"}
        </span>
      </span>
      {saved && <span className="badge">Saved</span>}
      <Icon name="chevron" size={18} className="chevron" />
    </Link>
  );
}
