import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../redux/cartSlice";
import { useState } from "react";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const cartCount = useSelector(state =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const handleSearch = () => {
    dispatch(setSearch(searchText));
    navigate("/");
  };

  return (
    <header className="header">
      <h2 className="logo" onClick={() => navigate("/")}>
        🛍️ ShoppyGlobe
      </h2>

      <div className="search-box">
        <input
          placeholder="Search products"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}> Search</button>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>
    </header>
  );
}
