import Icon from "../components/Icon";
import TabBar from "../components/TabBar";
import useToast from "../components/useToast";
import { useAccessibleRoutes, useTheme } from "../lib/storage";

// One settings row. Pass `value` for the grey text on the right.
function Row({ icon, title, sub, value, onClick }) {
  return (
    <button type="button" className="card" onClick={onClick}>
      <Icon name={icon} className="card-icon" />
      <span className="card-text">
        <span className="card-title">{title}</span>
        <span className="card-sub">{sub}</span>
      </span>
      {value && <span className="card-value">{value}</span>}
      <Icon name="chevron" size={18} className="chevron" />
    </button>
  );
}

export default function SettingsScreen() {
  const [accessibleRoutes, setAccessibleRoutes] = useAccessibleRoutes();
  const [theme, setTheme] = useTheme();
  const { toast, show } = useToast();
  const soon = () => show("Coming soon");

  return (
    <div className="screen">
      <header className="hero">
        <div className="hero-top">
          <span className="brand">ASU</span>
          <span className="hero-label">CAMPUS MAP</span>
        </div>
        <h1 className="hero-title">Settings</h1>
        <p className="hero-tag">Your campus. Your way around.</p>
      </header>

      <main className="content">
        <section className="section">
          <h2 className="section-label">MAP &amp; ROUTES</h2>
          <div className="list">
            <Row icon="building" title="Campus" sub="Only Albany State is mapped" value="Albany State" onClick={() => show("Albany State is the only campus right now")} />
            <div className="card">
              <Icon name="accessible" className="card-icon" />
              <span className="card-text">
                <span className="card-title">Accessible routes</span>
                <span className="card-sub">Saved for when routing is added</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={accessibleRoutes}
                aria-label="Accessible routes"
                className="switch"
                onClick={() => setAccessibleRoutes(!accessibleRoutes)}
              />
            </div>
            <Row
              icon="sun"
              title="App appearance"
              sub="Light or dark"
              value={theme === "dark" ? "Dark" : "Light"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            />
          </div>
        </section>

        <section className="section">
          <h2 className="section-label">PERMISSIONS &amp; ALERTS</h2>
          <div className="list">
            <Row icon="pin" title="Location access" sub="While using the app" onClick={soon} />
            <Row icon="bell" title="Notifications" sub="Route updates and campus alerts" value="On" onClick={soon} />
          </div>
        </section>

        <section className="section">
          <h2 className="section-label">HERE TO HELP</h2>
          <div className="list">
            <Row icon="help" title="Help & feedback" sub="Map tips or report a building issue" onClick={soon} />
          </div>
        </section>

        <p className="footer-note">ASU Campus Map &nbsp;·&nbsp; Version 1.0</p>
      </main>

      <TabBar active="settings" />
      {toast}
    </div>
  );
}
