import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';

function Menu() {
  const dispatch = useDispatch();

  const handleAdd = (item) => {
    dispatch(addItem(item));
  };

  const menuItems = [
    { id: 1, name: "Biriyani", price: 150, img: "https://www.shutterstock.com/image-photo/traditional-arabic-food-biryani-basmati-600nw-2469115757.jpg" },
    { id: 2, name: "Porotta Beef", price: 100, img: "https://www.shutterstock.com/image-photo/beef-curry-kerala-parathas-porotta-600nw-2295936871.jpg" },
    { id: 3, name: "Mandhi", price: 200, img: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/xmgalxauqajgfp50dsyx" },
  ];

  return (
    <>
      <Header/>
      <div className="container py-5">
        <h2 className="fw-bold text-center mb-4 text-primary">Our Menu 🍽️</h2>
        <div className="row g-4">
          {menuItems.map(item => (
            <div className="col-md-4" key={item.id}>
              <div className="card shadow-sm">
                <img src={item.img} className="card-img-top menu-img" alt={item.name} />
                <div className="card-body text-center">
                  <h5>{item.name}</h5>
                  <p className="text-muted mb-1">₹{item.price}</p>
                  <Link to='/cart'>
                    <button className="btn btn-primary btn-sm w-100" onClick={() => handleAdd(item)}>
                      Add to Cart
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
                  <div className="d-flex justify-content-center mt-3">
          <Link to="/">
            <button className="btn btn-primary px-4">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Menu;
