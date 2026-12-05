import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import useLocations from "../lib/useLocations";

const BUILDING = {
  name: "Billy C. Black",
  code: "BCB",
  description: "Classrooms and campus spaces",
  access: "Albany State University. Floor 1 is mapped; floors 2 and 3 are coming.",
};

export default function BuildingScreen() {
  const { locations } = useLocations();
  return (
    <div className="screen">
      <header className="hero hero--navy">
        <div className="hero-row">
          <Link to="/" className="back" aria-label="Back to home">
            <Icon name="back" size={22} />
          </Link>
          <span className="hero-kicker">FIND A BUILDING</span>
        </div>
        <h1 className="hero-title">{BUILDING.name}</h1>
        <span className="hero-meta">
          Building code {BUILDING.code} &nbsp;·&nbsp; Floor 1 available
        </span>
      </header>

      <main className="content">
        <section className="section">
          <h2 className="section-label">ABOUT</h2>
          <div className="list">
            <div className="card card--top">
              <Icon name="building" className="card-icon" />
              <span className="card-text">
                <span className="card-title">{BUILDING.description}</span>
                <span className="card-sub">{BUILDING.access}</span>
              </span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="section-label">SELECT A FLOOR</h2>
            <span className="section-count">{locations.length || "…"} locations</span>
          </div>
          <div className="list">
            <Link to="/floor/1" className="card">
              <Icon name="floor" className="card-icon" />
              <span className="card-text">
                <span className="card-title">Floor 1</span>
                <span className="card-sub">Classrooms, auditorium, student area</span>
              </span>
              <Icon name="chevron" size={18} className="chevron" />
            </Link>
            <div className="card card--disabled" aria-disabled="true">
              <Icon name="clock" className="card-icon" />
              <span className="card-text">
                <span className="card-title">Floors 2 &amp; 3</span>
                <span className="card-sub">Coming soon</span>
              </span>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-label">ACCESSIBILITY</h2>
          <div className="list">
            <div className="card">
              <Icon name="accessible" className="card-icon" />
              <span className="card-text">
                <span className="card-title">Accessible routes</span>
                <span className="card-sub">Not mapped yet. Routes are not available in this version.</span>
              </span>
            </div>
          </div>
        </section>

        <p className="footer-note">ASU Campus Map &nbsp;·&nbsp; Version 1.0</p>
      </main>

      <TabBar active="map" />
    </div>
  );
}
