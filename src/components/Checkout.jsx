import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useState } from "react";
import OrderSuccess from "./OrderSuccess";

export default function Checkout() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    dispatch(clearCart());
  };

  if (orderPlaced) {
    return <OrderSuccess order={items} />;
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      <form onSubmit={handleOrder}>
        <input required placeholder="Full Name" />
        <input required placeholder="Mobile Number" />
        <textarea required placeholder="Delivery Address" />

        <h3>Order Summary</h3>
        {items.map(item => (
          <p key={item.id}>
            {item.title} × {item.quantity}
          </p>
        ))}

        <h3>Total: ₹ {total}</h3>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}
