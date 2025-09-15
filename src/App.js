import { useState } from "react";
import Navbar from ".components/Navbar";
import ProductCard from "./components/Products";
import Cart from "./Components/Cart";
import products from "./data/products";
import ".styles/style.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <div className="container">
        <div className="products">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
        <Cart cartItems={cart} removeFromCart={removeFromCart} />
      </div>
    </div>
  );
}

export default App;


