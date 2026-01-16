import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";


export default function ProductItem({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
        onClick={() => navigate(`/product/${product.id}`)}
        style={{ cursor: "pointer" }}
      />

      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>

      <button onClick={() => dispatch(addToCart(product))}>
        Add to Cart
      </button>
    </div>
  );
}
