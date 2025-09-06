import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <h1>🛒 E-Commerce App</h1>
          <Login />
          <ProductList />
          <Cart />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

