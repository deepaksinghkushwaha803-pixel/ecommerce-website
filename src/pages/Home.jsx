import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

const categories = [
  { name: "Mobiles", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Electronics", icon: "💻" },
  { name: "Shoes", icon: "👟" },
  { name: "Beauty", icon: "💄" },
  { name: "Grocery", icon: "🛒" },
];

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
];

const toDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const isNewArrival = (product) => {
  const createdAt = toDate(product.createdAt || product.created_at || product.created);

  if (product.isNewArrival || product.newArrival || product.badge === "New") return true;
  if (!createdAt) return false;

  const daysDifference = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24);
  return daysDifference <= 30;
};

const isBestSeller = (product) => {
  if (
    product.isBestSeller ||
    product.bestSeller ||
    product.best_seller ||
    product.bestseller ||
    product.badge === "Best Seller"
  ) {
    return true;
  }

  const salesCount = Number(product.salesCount || product.soldCount || product.orders || 0);
  if (salesCount > 25) return true;

  return /phone|headphone|watch|speaker|laptop|tablet/i.test(
    `${product.name || ""} ${product.category || ""}`
  );
};

const normalizeProduct = (product, index) => {
  const price = Number(product.price ?? 0) || 0;
  const rawRating = Number(product.rating ?? product.averageRating ?? product.stars ?? product.reviewRating ?? 0);
  const rating =
    rawRating > 0
      ? Math.min(5, rawRating)
      : Math.min(5, 3.5 + (index % 4) * 0.3 + (price > 5000 ? 0.2 : 0));

  return {
    ...product,
    price,
    rating,
    isNewArrival: isNewArrival(product),
    isBestSeller: isBestSeller(product),
  };
};

const Home = ({ products = [], addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("featured");
  const [minRating, setMinRating] = useState("all");
  const [showNewArrivals, setShowNewArrivals] = useState(false);
  const [showBestSeller, setShowBestSeller] = useState(false);

  const normalizedProducts = useMemo(() => {
    const baseProducts = Array.isArray(products) && products.length > 0 ? products : fallbackProducts;

    return baseProducts
      .map((product, index) => normalizeProduct(product, index))
      .filter((product) => {
        if (!selectedCategory) return true;
        return (product.category || "General").toLowerCase() === selectedCategory.toLowerCase();
      });
  }, [products, selectedCategory]);

  const displayedProducts = useMemo(() => {
    const sortedProducts = [...normalizedProducts];

    switch (sortOrder) {
      case "price-asc":
        sortedProducts.sort((left, right) => left.price - right.price);
        break;
      case "price-desc":
        sortedProducts.sort((left, right) => right.price - left.price);
        break;
      default:
        break;
    }

    return sortedProducts.filter((product) => {
      const meetsRating = minRating === "all" || product.rating >= Number(minRating);
      const meetsNewArrival = !showNewArrivals || product.isNewArrival;
      const meetsBestSeller = !showBestSeller || product.isBestSeller;
      return meetsRating && meetsNewArrival && meetsBestSeller;
    });
  }, [minRating, normalizedProducts, showBestSeller, showNewArrivals, sortOrder]);

  return (
    <div className="home-page">
      <section className="hero-banner">
        <div>
          <h1>Big Billion Sale</h1>
          <p>Up to 70% OFF on Top Products</p>
          <button>Shop Now</button>
        </div>
      </section>

      <section className="category-section">
        <h2>Shop By Category</h2>

        <div className="category-actions">
          {selectedCategory && (
            <button className="link-button" onClick={() => setSelectedCategory(null)}>
              Clear: {selectedCategory}
            </button>
          )}
        </div>

        <div className="category-grid">
          {categories.map((cat, index) => (
            <div
              className={"category-card" + (selectedCategory === cat.name ? " active" : "")}
              key={index}
              onClick={() => setSelectedCategory(cat.name)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedCategory(cat.name);
              }}
            >
              <div className="category-icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="offer-section">
        <div className="offer-card">
          <h2>Mega Electronics Offer</h2>
          <p>Latest gadgets at best prices</p>
        </div>

        <div className="offer-card">
          <h2>Fashion Sale</h2>
          <p>Trending styles starting ₹299</p>
        </div>
      </section>

      <section>
        <div className="product-toolbar">
          <div className="filter-group">
            <label htmlFor="sort-products">Sort by</label>
            <select id="sort-products" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price Low → High</option>
              <option value="price-desc">Price High → Low</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="rating-filter">Minimum rating</label>
            <select id="rating-filter" value={minRating} onChange={(event) => setMinRating(event.target.value)}>
              <option value="all">All ratings</option>
              <option value="4">4+ stars</option>
              <option value="3">3+ stars</option>
            </select>
          </div>

          <div className="filter-group filter-options">
            <label className="checkbox-pill">
              <input
                type="checkbox"
                checked={showNewArrivals}
                onChange={() => setShowNewArrivals((current) => !current)}
              />
              New Arrivals
            </label>
            <label className="checkbox-pill">
              <input
                type="checkbox"
                checked={showBestSeller}
                onChange={() => setShowBestSeller((current) => !current)}
              />
              Best Seller
            </label>
          </div>
        </div>

        <div className="results-summary">
          <h2>Featured Products</h2>
          <span>{displayedProducts.length} products</span>
        </div>

        <div className="product-grid">
          {displayedProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            displayedProducts.map((product) => (
              <ProductCard key={product._id || product.id || product.name} product={product} addToCart={addToCart} />
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
