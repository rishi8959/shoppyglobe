import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
  (sum, item) => sum + item.price * item.quantity,0);


  if (items.length === 0) {
    return <h2 style={{ textAlign: "center" }}>🛒 Cart is empty</h2>;
  }

  return (
    <div>
      <h2>Your Cart</h2>
      <h3>Total: ₹ {total}</h3>
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
      <Link to="/checkout">
        <button>Proceed to Checkout</button>
      </Link>
    </div>
  );
}
