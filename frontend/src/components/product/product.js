import React from "react";
import { Link } from "react-router-dom";
import Rating from "../rating/rating";

function Product({ product }) {
  return (
    <div className="mix col-lg-3 col-md-4 col-sm-6">
      
      {/* IMAGE BOX */}
      <div className="mixBack">
        <div className="mixBacImage">
          <img src={product.image} alt={product.name} />
        </div>

        {/* HOVER ICONS */}
        <div className="mixlebal">
          <Link to={`/products/${product._id}`} className="mixLebalIcon">
            <i className="fas fa-eye"></i>
          </Link>

          <Link to={`/products/${product._id}`} className="mixLebalIcon">
            <i className="fas fa-shopping-cart"></i>
          </Link>

          <Link to={`/products/${product._id}`} className="mixLebalIcon">
            <i className="far fa-heart"></i>
          </Link>
        </div>
      </div>

      {/* TEXT SECTION */}
      <div className="mixtext">
        <p>
          <Link to={`/products/${product._id}`}>
            {product.name}
          </Link>
        </p>

        {/* RATING */}
        <Rating 
          rating={product.rating} 
          numReviews={product.numReviews} 
        />

        {/* PRICE */}
        <h3>${product.price}</h3>
      </div>

    </div>
  );
}

export default Product;