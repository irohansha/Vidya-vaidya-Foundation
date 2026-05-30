import { ChevronDown, ChevronUp, HeartHandshake, LogIn, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/Vidya1.png";
import useRouteActions from "../hooks/useRouteActions";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [eventsDropdown, setEventsDropdown] = useState(false);
  const [storiesDropdown, setStoriesDropdown] = useState(false);
  const [showScrollHome, setShowScrollHome] = useState(false);
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { goHome } = useRouteActions();

  const toggleMobileMenu = () => setIsMobileMenuOpen((open) => !open);

  const handleBrandClick = (event) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    goHome();
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setEventsDropdown(false);
    setStoriesDropdown(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const footerZoneReached = scrollTop + viewportHeight >= documentHeight - 220;
      setShowScrollHome(footerZoneReached && scrollTop > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const closeMenu = () => setIsMobileMenuOpen(false);

    const handlePointerOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handlePointerOutside);
    document.addEventListener("touchstart", handlePointerOutside, { passive: true });
    window.addEventListener("scroll", closeMenu, { passive: true });
    window.addEventListener("touchmove", closeMenu, { passive: true });
    window.addEventListener("wheel", closeMenu, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handlePointerOutside);
      document.removeEventListener("touchstart", handlePointerOutside);
      window.removeEventListener("scroll", closeMenu);
      window.removeEventListener("touchmove", closeMenu);
      window.removeEventListener("wheel", closeMenu);
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Our Mission", path: "/mission" },
    { title: "Partners", path: "/partners" },
  ];

  const isEventsActive =
    location.pathname === "/PhotoGallery" || location.pathname === "/VideoGallery";
  const isStoriesActive = location.pathname === "/news";

  return (
    <>
      <header className="vv-navbar" ref={headerRef}>
        <div className="vv-navbar-inner">
          <NavLink to="/" className="vv-brand" onClick={handleBrandClick}>
            <img src={logo} alt="VidyaVaidya Logo" className="vv-logo" />
            <span className="vv-brand-text">VidyaVaidya</span>
          </NavLink>

          <nav className="vv-nav-group" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.title}
                to={link.path}
                className={({ isActive }) => (isActive ? "vv-nav-link active" : "vv-nav-link")}
              >
                {link.title}
              </NavLink>
            ))}

            <div
              className="vv-dropdown-container"
              onMouseEnter={() => setEventsDropdown(true)}
              onMouseLeave={() => setEventsDropdown(false)}
            >
              <button
                type="button"
                className={`vv-nav-link ${isEventsActive ? "active" : ""}`}
                aria-expanded={eventsDropdown}
              >
                <span>Events</span>
                <ChevronDown size={14} className={`vv-nav-chevron ${eventsDropdown ? "open" : ""}`} />
              </button>
              {eventsDropdown && (
                <div className="vv-dropdown-menu">
                  <NavLink to="/PhotoGallery" className="vv-dropdown-item">
                    Photo Gallery
                  </NavLink>
                  <NavLink to="/VideoGallery" className="vv-dropdown-item">
                    Video Gallery
                  </NavLink>
                </div>
              )}
            </div>

            <div
              className="vv-dropdown-container"
              onMouseEnter={() => setStoriesDropdown(true)}
              onMouseLeave={() => setStoriesDropdown(false)}
            >
              <button
                type="button"
                className={`vv-nav-link ${isStoriesActive ? "active" : ""}`}
                aria-expanded={storiesDropdown}
              >
                <span>Stories</span>
                <ChevronDown size={14} className={`vv-nav-chevron ${storiesDropdown ? "open" : ""}`} />
              </button>
              {storiesDropdown && (
                <div className="vv-dropdown-menu">
                  <NavLink to="/news" className="vv-dropdown-item">
                    News
                  </NavLink>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "vv-nav-link active" : "vv-nav-link")}
            >
              Contact
            </NavLink>

            <button
              type="button"
              onClick={() => navigate("/join-community")}
              className={
                location.pathname === "/join-community"
                  ? "vv-nav-link vv-join-community active"
                  : "vv-nav-link vv-join-community"
              }
            >
              <HeartHandshake size={15} />
              Be A Part of Us
            </button>
          </nav>

          <div className="vv-actions">
            <button type="button" onClick={() => navigate("/donate")} className="vv-btn vv-btn-donate">
              <HeartHandshake size={16} />
              Donate Now
            </button>

            <button
              type="button"
              onClick={() => navigate("/auth")}
              className="vv-btn vv-btn-login desktop-only"
            >
              <LogIn size={16} />
              Login
            </button>

            <button
              type="button"
              className="vv-mobile-toggle"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <>
            <button
              type="button"
              className="vv-mobile-overlay"
              aria-label="Close mobile menu"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="vv-mobile-menu">
              {navLinks.map((link) => (
                <NavLink
                  key={link.title}
                  to={link.path}
                  className="vv-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </NavLink>
              ))}

              <div className="vv-mobile-group">
                <span className="vv-mobile-group-title">Events</span>
                <NavLink
                  to="/PhotoGallery"
                  className="vv-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Photo Gallery
                </NavLink>
                <NavLink
                  to="/VideoGallery"
                  className="vv-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Video Gallery
                </NavLink>
              </div>

              <div className="vv-mobile-group">
                <span className="vv-mobile-group-title">Stories</span>
                <NavLink to="/news" className="vv-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  News
                </NavLink>
              </div>

              <NavLink to="/contact" className="vv-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/join-community");
                }}
                className="vv-nav-link vv-join-community"
              >
                <HeartHandshake size={15} />
                Be a Part of Us
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/auth");
                }}
                className="vv-btn vv-btn-login"
              >
                <LogIn size={16} />
                Login
              </button>
            </div>
          </>
        )}
      </header>
      <div className="vv-navbar-spacer" aria-hidden="true" />

      {showScrollHome && (
        <button
          type="button"
          className="vv-scroll-home"
          onClick={handleBrandClick}
          aria-label="Scroll to top and go to home"
        >
          <ChevronUp size={18} />
        </button>
      )}
    </>
  );
}
