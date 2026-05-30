import logo from "../assets/Vidya1.png";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="vv-loader">
      <div className="vv-loader__panel">
        <div className="vv-loader__mark-wrap">
          <span className="vv-loader__ring" />
          <span className="vv-loader__ring-secondary" />
          <div className="vv-loader__logo-shell">
            <img src={logo} alt="VidyaVaidya Logo" className="vv-loader__logo" />
          </div>
        </div>

        <h1 className="vv-loader__title">Vidyavaidya</h1>
        <p className="vv-loader__subtitle">
          Preparing the foundation experience for education, healthcare, and community support.
        </p>

        <div className="vv-loader__progress" aria-hidden="true">
          <div className="vv-loader__progress-bar" />
        </div>

        <div className="vv-loader__pillars">
          <span>Education</span>
          <span>Healthcare</span>
          <span>Community</span>
        </div>
      </div>
    </div>
  );
}
