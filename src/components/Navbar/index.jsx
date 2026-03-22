import { useNavigation } from "../../context";
import "./index.css";

/**
 * Navbar
 *
 * Sticky top navigation bar.
 * Consumes NavigationContext directly so it never needs prop drilling.
 */
export default function Navbar() {
  const { navigateHome, navigateToSearch } = useNavigation();

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={navigateHome} aria-label="Go to home">
          <span aria-hidden="true">🔥</span>
          <span className="navbar__logo-text">PULSE</span>
        </button>

        {/* Primary links */}
        <div className="navbar__links">
          <button className="navbar__link navbar__link--active" onClick={navigateHome}>Hot Topics</button>
          <button className="navbar__link" onClick={() => navigateToSearch("", null)}>
            Explore
          </button>
          <button className="navbar__link">For You</button>
        </div>

        {/* Right side actions */}
        <div className="navbar__actions">
          <button
            className="navbar__search-btn"
            onClick={() => navigateToSearch("", null)}
            aria-label="Open search"
          >
            🔍
          </button>
          <button className="navbar__avatar" aria-label="User profile">
            ME
          </button>
        </div>
      </div>
    </nav>
  );
}
