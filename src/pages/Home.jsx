import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faStar, faUtensils } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section
        className="py-5"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-photo/delicious-chicken-rolls-stuffed-with-cheese-spinach-wrapped-strips-bacon-top-view_2829-17420.jpg?semt=ais_hybrid&w=740&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Dark overlay */}
        {/* <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.4)",
          }}
        ></div> */}

        <div className="container position-relative">
          <div className="col-lg-6 bg-white p-4 rounded shadow">
            <h1 className="fw-bold display-5 text-primary">
              Taste the Best Food in Town 🍕
            </h1>
            <p className="lead mt-3 text-secondary">
              Hot, fresh & delicious meals delivered right to your doorstep.
              Quality ingredients, fast delivery & unbeatable taste!
            </p>

            <Link to="/menu">
              <button className="btn btn-primary btn-lg mt-2">
                Order Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm bg-white">
                <FontAwesomeIcon
                  icon={faTruck}
                  className="fs-1 text-primary mb-2"
                />
                <h5>Fast Delivery</h5>
                <p>Fresh food delivered to your doorstep in minutes.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm bg-white">
                <FontAwesomeIcon
                  icon={faUtensils}
                  className="fs-1 text-primary mb-2"
                />
                <h5>Fresh Ingredients</h5>
                <p>We use only the best ingredients in all our dishes.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm bg-white">
                <FontAwesomeIcon
                  icon={faStar}
                  className="fs-1 text-primary mb-2"
                />
                <h5>Top Rated Taste</h5>
                <p>Customer-loved recipes with authentic flavors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
