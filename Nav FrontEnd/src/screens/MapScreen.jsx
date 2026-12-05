import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import FloorMap from "../components/FloorMap";

export default function MapScreen() {
  return (
    <div className="screen">
      <header className="hero hero--navy">
        <div className="hero-row">
          <Link to="/" className="back" aria-label="Back to home">
            <Icon name="back" size={22} />
          </Link>
          <span className="hero-kicker">GENERAL MAP</span>
        </div>
        <h1 className="hero-title">Billy C. Black</h1>
        <span className="hero-meta">Floor 1 plan</span>
      </header>

      <main className="content">
        <FloorMap />
        <Link to="/floor/1" className="btn-primary">
          <Icon name="room" size={18} />
          Browse Floor 1 rooms
        </Link>
        <p className="empty">Only the Billy C. Black Building is mapped so far.</p>
      </main>

      <TabBar active="map" />
    </div>
  );
}
