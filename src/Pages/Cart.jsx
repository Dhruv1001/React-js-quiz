import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../Features/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id}>
          {item.title} x {item.quantity}
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}
      <Link to="/checkout">Go to Checkout</Link>
    </div>
  );
};

export default Cart;
