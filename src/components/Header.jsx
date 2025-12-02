import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="container-p">
      <nav className="navbar navbar-expand-lg shadow-sm py-3 custom-nav border-c">
        <div className="container">

          {/* LEFT LOGO */}
          <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
            <span className="logo-badge me-2"></span>
            Rankers
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* COLLAPSIBLE MENU */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {/* LOGIN BUTTON FOR MOBILE */}
              <li className="nav-item d-block d-lg-none mt-2">
                <button className="btn-head px-4 d-block mx-auto">Login</button>
              </li>
            </ul>
          </div>

          {/* LOGIN BUTTON FOR DESKTOP */}
          <div className="d-none d-lg-block">
            <button className="btn-head px-4">Login</button>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Header;
