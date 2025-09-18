import { useState } from "react";
import { products } from "./data/products";
import FilterBar from "./components/FilterBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [filters, setFilters] = useState({ category: "All", maxPrice: "" });

  const handleFilterChange = ({ category, maxPrice }) => {
    setFilters({ category, maxPrice });
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const filteredProducts = products.filter((product) => {
    const categoryMatch = filters.category === "All" || product.category === filters.category;
    const priceMatch = filters.maxPrice === "" || product.price <= Number(filters.maxPrice);
    return categoryMatch && priceMatch;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Ecommerce Product List</h1>

      <FilterBar onFilter={handleFilterChange} />

      <ProductList products={filteredProducts} addToCart={addToCart} />

      <Cart cart={cart} updateCart={setCart} />
    </div>
  );
}

export default App;
