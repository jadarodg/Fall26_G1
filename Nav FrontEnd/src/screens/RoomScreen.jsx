import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import FloorMap from "../components/FloorMap";
import useLocations from "../lib/useLocations";
import useToast from "../components/useToast";
import { findLocation, typeLabel } from "../lib/locations";
import { useSavedRooms } from "../lib/storage";

export default function RoomScreen() {
  const { roomId } = useParams();
  const { locations, loading } = useLocations();
  const { isSaved, toggle } = useSavedRooms();
  const { toast, show } = useToast();

  const loc = findLocation(locations, roomId);
  const saved = loc ? isSaved(loc.id) : false;

  function onSave() {
    toggle(loc.id);
    show(saved ? "Removed from Saved" : "Saved");
  }

  return (
    <div className="screen">
      <header className="hero hero--navy">
        <div className="hero-row">
          <Link to="/floor/1" className="back" aria-label="Back to floor list">
            <Icon name="back" size={22} />
          </Link>
          <span className="hero-kicker">BILLY C. BLACK · FLOOR 1</span>
        </div>
        <h1 className="hero-title">{loc ? loc.name : loading ? "Loading…" : "Not found"}</h1>
        {loc && <span className="hero-meta">{typeLabel(loc.type)}</span>}
      </header>

      <main className="content">
        {loc ? (
          <>
            <section className="section">
              <h2 className="section-label">WHERE IT IS</h2>
              <FloorMap highlightId={loc.id} />
            </section>

            <section className="section">
              <h2 className="section-label">DETAILS</h2>
              <div className="list">
                <div className="card card--top">
                  <Icon name="building" className="card-icon" />
                  <span className="card-text">
                    <span className="card-title">Billy C. Black Building (BCB)</span>
                    <span className="card-sub">Floor 1</span>
                  </span>
                </div>
                {loc.room_number && (
                  <div className="card card--top">
                    <Icon name="room" className="card-icon" />
                    <span className="card-text">
                      <span className="card-title">Room {loc.room_number}</span>
                      <span className="card-sub">{loc.description}</span>
                    </span>
                  </div>
                )}
                {!loc.room_number && (
                  <div className="card card--top">
                    <Icon name="floor" className="card-icon" />
                    <span className="card-text">
                      <span className="card-title">{loc.name}</span>
                      <span className="card-sub">{loc.description}</span>
                    </span>
                  </div>
                )}
              </div>
            </section>

            <button type="button" className="btn-primary" onClick={onSave}>
              <Icon name="bookmark" size={18} />
              {saved ? "Remove from Saved" : "Save room"}
            </button>
          </>
        ) : (
          !loading && (
            <p className="empty">
              We couldn't find that room. <Link to="/floor/1" className="link">Browse Floor 1</Link>
            </p>
          )
        )}
      </main>

      <TabBar active="map" />
      {toast}
    </div>
  );
}
