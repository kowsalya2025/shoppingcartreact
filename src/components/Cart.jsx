import { useCart } from "../hooks/useCart";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cart, removeItem, clearCart } = useCart();
  const { user } = useAuth();

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const handleCheckout = () => {
    if (!user) {
      alert("Please login to checkout.");
      return;
    }
    alert("✅ Checkout successful!");
    clearCart();
  };

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {cart.map((p) => (
        <div key={p.id} className="cart-item">
          <p>{p.title} (x{p.qty}) - ${p.price * p.qty}</p>
          <button onClick={() => removeItem(p.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      <button onClick={handleCheckout}>Checkout</button>
    </div>
  );
}
