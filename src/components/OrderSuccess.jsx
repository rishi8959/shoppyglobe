import { Link } from "react-router-dom";

export default function OrderSuccess({ order }) {
  return (
    <div className="order-success">
      <h2>🎉 Order Placed Successfully!</h2>

      <h3>My Order</h3>
      {order.map(item => (
        <p key={item.id}>
          {item.title} × {item.quantity}
        </p>
      ))}

      <Link to="/">
        <button>Go to Home</button>
      </Link>
    </div>
  );
}
