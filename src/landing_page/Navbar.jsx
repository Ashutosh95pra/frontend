import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top bg-white"
    >
      <div className="container">
        <Link to={"/"} className="navbar-brand">
        <img
          src="media/images/logo.svg"
          alt="company logo"
          style={{ width: "25%" }}
        />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fs-6">
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/signup"}>
                Signup
              </Link>
            </li>
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/logIn"}>
                Login
              </Link>
            </li>
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/about"}>
                About
              </Link>
            </li>
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/pricing"}>
                Pricing
              </Link>
            </li>
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/product"}>
                Product
              </Link>
            </li>
            <li className="nav-item me-5">
              <Link className="nav-link active" aria-current="page" to={"/support"}>
                Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
