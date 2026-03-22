import SearchBar from "../SearchBar";
import "./index.css";

/**
 * HeroSection
 *
 * Full-width hero for the Landing page with animated background orbs,
 * headline, subheading, and embedded SearchBar.
 *
 * @param {{ onSearch: Function }} props
 */
export default function HeroSection({ onSearch }) {
  return (
    <header className="hero">
      {/* Decorative animated orbs */}
      <div className="hero__bg" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="hero__orb" style={{ "--orb-index": i }} />
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <span aria-hidden="true">🔥</span> HOT TOPICS
        </div>

        <h1 className="hero__title">
          What the World
          <br />
          is Talking About
        </h1>

        <p className="hero__subtitle">
          20 most trending posts — live across all categories
        </p>

        <div className="hero__search-wrap">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </header>
  );
}
