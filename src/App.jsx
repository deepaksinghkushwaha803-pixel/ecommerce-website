import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import ManageProducts from "./pages/ManageProducts";
import ProductDetails from "./pages/ProductDetails";

import api from "./services/api2";

import "./App.css";

const fallbackProducts = [
  {
    _id: "demo-1",
    name: "iPhone 15",
    description: "A powerful phone with an excellent camera and long battery life.",
    price: 79999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    category: "Mobiles",
    rating: 4.8,
    isBestSeller: true,
    createdAt: "2025-01-20T10:00:00.000Z",
  },
  {
    _id: "demo-2",
    name: "Running Shoes",
    description: "Comfortable sneakers designed for daily workouts and travel.",
    price: 2999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    category: "Shoes",
    rating: 4.3,
    createdAt: "2025-02-10T10:00:00.000Z",
  },
  {
    _id: "demo-3",
    name: "Noise Headphones",
    description: "Immersive sound with active noise cancellation and 30-hour battery life.",
    price: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
    rating: 4.6,
    isBestSeller: true,
    createdAt: "2025-03-04T10:00:00.000Z",
  },
  {
    _id: "demo-4",
    name: "Summer Dress",
    description: "Lightweight fashion staple for made-for-you everyday style.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
    category: "Fashion",
    rating: 4.1,
    createdAt: "2025-04-12T10:00:00.000Z",
  },
  {
    _id: "demo-5",
    name: "Smart Watch",
    description: "Track fitness, notifications, and sleep in one elegant wrist device.",
    price: 6999,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
    rating: 4.4,
    createdAt: "2025-04-20T10:00:00.000Z",
  },
  {
    _id: "demo-6",
    name: "Backpack",
    description: "Durable travel backpack with padded laptop compartment and organized pockets.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    category: "Fashion",
    rating: 4.2,
    createdAt: "2025-04-25T10:00:00.000Z",
  },
  {
    _id: "demo-7",
    name: "Skincare Set",
    description: "Glow-enhancing skincare kit with cleanser, toner, and moisturizer.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
    category: "Beauty",
    rating: 4.7,
    createdAt: "2025-02-02T10:00:00.000Z",
  },
  {
    _id: "demo-8",
    name: "Smart Speaker",
    description: "Voice-controlled speaker with immersive sound and smart home integration.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
    rating: 4.3,
    createdAt: "2025-03-15T10:00:00.000Z",
  },
  {
    _id: "demo-9",
    name: "Grocery Kit",
    description: "Curated pantry essentials including spices, snacks, and everyday staples.",
    price: 999,
    image: "https://images.unsplash.com/photo-1585238342028-1fca64fe0f82?auto=format&fit=crop&w=600&q=80",
    category: "Grocery",
    rating: 4.0,
    createdAt: "2025-03-18T10:00:00.000Z",
  },
  {
    _id: "demo-10",
    name: "Laptop Sleeve",
    description: "Protective neoprene sleeve for 13-15 inch laptops with sleek styling.",
    price: 799,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
    rating: 4.5,
    createdAt: "2025-04-05T10:00:00.000Z",
  },
];

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("bm_user");
    const storedCart = localStorage.getItem("bm_cart");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        const payload = Array.isArray(response.data)
          ? response.data
          : response.data?.products || [];

        if (payload.length > 0) {
          setProducts(payload);
        } else {
          setProducts(fallbackProducts);
        }
      } catch (error) {
        console.log("Products Error:", error);
        setProducts(fallbackProducts);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("bm_cart", JSON.stringify(cart));
  }, [cart]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("bm_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem("bm_user");
    localStorage.removeItem("bm_token");
    localStorage.removeItem("bm_cart");
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);

      if (existing) {
        return current.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item._id !== productId));
      return;
    }

    setCart((current) => current.map((item) => (item._id === productId ? { ...item, quantity } : item)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} cartCount={cartCount} />

      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
          <Route path="/products/:id" element={<ProductDetails addToCart={addToCart} />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register onLogin={handleLogin} />} />
          <Route path="/checkout" element={user ? <Checkout cart={cart} totalAmount={totalAmount} clearCart={clearCart} updateQuantity={updateQuantity} /> : <Navigate to="/login" />} />
          <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
          <Route path="/manage-products" element={user ? <ManageProducts /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
