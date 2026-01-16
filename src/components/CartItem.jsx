import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div>
        <h4>{item.title}</h4>
        <p>₹ {item.price}</p>

        <div className="qty">
          <button
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, qty: item.quantity - 1 }))
            }
            disabled={item.quantity === 1}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, qty: item.quantity + 1 }))
            }
          >
            +
          </button>
        </div>

        <button
          className="remove"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
