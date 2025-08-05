import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css"; // optional CSS if you want custom styles

const ProductCard = ({ product, addProduct }) => {
  const isOutOfStock = product.rating?.count === 0;
  const [selectedVariant, setSelectedVariant] = useState("");

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    addProduct({ ...product, selectedVariant });
  };

  return (
    <div className="product-card card h-100 shadow-sm">
      <img
        src={product.image}
        alt={product.title}
        className="card-img-top p-3"
        style={{ height: 250, objectFit: "contain" }}
      />
      <div className="card-body text-center">
        <h6 className="card-title text-truncate" title={product.title}>
          {product.title}
        </h6>
        <p className="text-muted mb-1">${product.price.toFixed(2)}</p>

        {/* Variant dropdown */}
        <select
          className="form-select form-select-sm mb-2"
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
        >
          <option value="">Select Variant</option>
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>

        <div className="d-flex justify-content-center gap-2">
          <Link to={`/product/${product.id}`} className="btn btn-outline-dark btn-sm">
            View
          </Link>
          <button
            className="btn btn-dark btn-sm"
            onClick={handleAddToCart}
            disabled={isOutOfStock || !selectedVariant}
          >
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;