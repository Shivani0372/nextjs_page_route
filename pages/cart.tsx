import { useCart } from "../context/cartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();

  return (
    <div className="container mt-5">
      <h2 className="mb-4">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <img src={item.image} alt={item.name} width={50} className="me-2 rounded" />
                  {item.name} (x{item.quantity})
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-warning me-2" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="btn btn-success">Proceed to Checkout</button>
        </>
      )}
    </div>
  );
}
