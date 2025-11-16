import { useState } from "react";
import "./Header.css";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-container">
          <button
            className="icon-btn hamburger-btn"
            aria-label="Open menu"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M3 12H21M3 6H21M3 18H21" />
            </svg>
          </button>

          <div className="logo">
            <img
              src="https://myjiostatic.cdn.jio.com/cms/assets/500-logo-dekstop-latest.svg"
              alt="Jio"
            ></img>
          </div>

          <nav className="main-nav">
            <a href="#" className="nav-link">
              Mobile
            </a>
            <a href="#" className="nav-link active">
              Home
            </a>
            <a href="#" className="nav-link">
              Business
            </a>
            <a href="#" className="nav-link">
              Support
            </a>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M10.004 2a7 7 0 015.6 11.19l6.11 6.1a1.002 1.002 0 01-.325 1.639.999.999 0 01-1.095-.219l-6.1-6.11A7 7 0 1110.004 2zm0 12a5 5 0 100-10 5 5 0 000 10z"
                  fill="currentColor"
                ></path>
              </svg>
            </button>
            <div class="profile-wrapper">
              <div class="profile-icon">
                <svg
                  class="w-6 h-6 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M16 6a4 4 0 11-8 0 4 4 0 018 0zm4 10.5c0 3.038-3.582 5.5-8 5.5s-8-2.462-8-5.5S7.582 11 12 11s8 2.462 8 5.5z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="jio-bottom-nav">
        <a href="#" class="nav-item">
          Discover
        </a>
        <a href="#" class="nav-item">
          Browse Plans
        </a>
        <a href="#" class="nav-item">
          Get JioHome
        </a>
        <a href="#" class="nav-item">
          Apps & Services
        </a>

        <a href="#" class="nav-item active">
          Devices
        </a>

        <a href="#" class="nav-item">
          Pay Bills
        </a>
        <a href="#" class="nav-item">
          Recharge
        </a>
        <a href="#" class="nav-item">
          JioPC
        </a>
      </div>

      <div className={`mobile-nav ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="icon-btn close-btn"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6L18 18" />
            </svg>
          </button>
        </div>
        <div className="mobile-nav-content">
          <div className="mobile-nav-section">
            <a href="#" className="mobile-nav-link expandable">
              <span>Mobile</span>
              <span className="plus-minus">+</span>
            </a>
          </div>
          <div className="mobile-nav-section">
            <a href="#" className="mobile-nav-link expandable active">
              <span>Home</span>
              <span className="plus-minus">-</span>
            </a>
            <div className="mobile-sub-nav">
              <a href="#" className="mobile-sub-link">
                Discover
              </a>
              <a href="#" className="mobile-sub-link">
                Browse Plans
              </a>
              <a href="#" className="mobile-sub-link">
                Get JioHome
              </a>
              <a href="#" className="mobile-sub-link">
                Apps & Services
              </a>
              <a href="#" className="mobile-sub-link">
                Devices
              </a>
              <a href="#" className="mobile-sub-link">
                Pay Bills
              </a>
              <a href="#" className="mobile-sub-link">
                Recharge
              </a>
              <a href="#" className="mobile-sub-link">
                JioPC
              </a>
            </div>
          </div>
          <div className="mobile-nav-section">
            <a href="#" className="mobile-nav-link">
              <span>Business</span>
            </a>
          </div>
          <div className="mobile-nav-section">
            <a href="#" className="mobile-nav-link expandable">
              <span>Support</span>
              <span className="plus-minus">+</span>
            </a>
          </div>
        </div>
      </div>
      {/* Overlay for closing menu */}
      {isMobileMenuOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;
