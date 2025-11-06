import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faBars } from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";

function Header() {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2" to="/">
          🍽️ FoodZone
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-4">

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/menu">Menu</Link>
            </li>

            {/* Cart Button */}
            <li className="nav-item">
              <Link className="btn btn-light position-relative fw-bold" to="/cart">
                <FontAwesomeIcon icon={faCartShopping} /> Cart
                {totalQuantity > 0 && (
                  <span className="badge bg-danger position-absolute top-0 translate-middle">
                    {totalQuantity}
                  </span>
                )}
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
