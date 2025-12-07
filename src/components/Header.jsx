import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../state/CartProvider";

const Header = () => {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <header className="pa3 flex justify-between items-center">
      <Link to="/" className="f3 link dim">
        Fullstack Prints
      </Link>

      <nav className="flex items-center">
        <Link to="/orders" className="link dim mh2">
          Orders
        </Link>

        <Link to="/cart" className="link dim mh2">
          Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
};

export default Header;
