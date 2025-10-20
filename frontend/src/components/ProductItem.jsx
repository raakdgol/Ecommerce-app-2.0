import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const ProductItem = ({ id, image, name, price, sizes }) => {
  const { addToCart } = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState("");

  return (
    <div className="product-item">
      <Link to={`/product/${id}`}>
        <div className="product-img">
          <img src={image} alt={name} />
        </div>
      </Link>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <div className="product-price">${price}</div>
        <div className="size-selector">
          <select 
            value={selectedSize} 
            onChange={(e) => setSelectedSize(e.target.value)}
            className="size-select"
          >
            <option value="">Select Size</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(id, selectedSize)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

ProductItem.propTypes = {
  id: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  sizes: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ProductItem;

