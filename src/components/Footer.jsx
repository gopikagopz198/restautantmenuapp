import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faLocationDot, faEnvelope } from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
    <footer className="bg-primary text-light pt-4 pb-2 mt-5">
      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-3">
            <h4 className="fw-bold">🍽️ FoodZone</h4>
 <p className="small">
  <b>Crafted with passion, served with love.</b> <br />
  Premium ingredients, chef-curated dishes, unforgettable taste.
</p>

          </div>

          {/* Links */}
        

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-semibold">Contact Us</h5>
            <p className="small mb-1"><FontAwesomeIcon icon={faLocationDot} className="text-danger" /> Kochi, Kerala, India</p>
            <p className="small mb-1"><FontAwesomeIcon icon={faPhone}/> +91 98765 43210</p>
            <p className="small"><FontAwesomeIcon icon={faEnvelope} /> support@foodzone.com</p>
          </div>

            <div className="col-md-4 mb-3">
            <h5 className="fw-semibold">Feedback</h5>
            <input type="text " placeholder="Enter your suggestions" className="w-100 p-2" />

          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center small">
          @2025 <b>FoodZone</b> — All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
