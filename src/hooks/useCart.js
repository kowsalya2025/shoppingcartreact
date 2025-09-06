import { useCartContext } from "../context/CartContext";

export function useCart() {
  const { cart, setCart } = useCartContext();

  const addItem = (item) => {
    const existing = cart.find((p) => p.id === item.id);
    if (existing) {
      setCart(cart.map((p) =>
        p.id === item.id ? { ...p, qty: p.qty + 1 } : p
      ));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((p) => p.id !== id));
  };

  const clearCart = () => setCart([]);

  return { cart, addItem, removeItem, clearCart };
}
