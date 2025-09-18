import { useState } from "react";

export default function FilterBar({ onFilter }) {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const handleChange = (newCategory, newMaxPrice) => {
    onFilter({ category: newCategory, maxPrice: newMaxPrice });
  };

  return (
    <div className="flex gap-4 mb-6">
      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          handleChange(e.target.value, maxPrice);
        }}
        className="border p-2 rounded"
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Home</option>
      </select>

      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice}
        onChange={(e) => {
          setMaxPrice(e.target.value);
          handleChange(category, e.target.value);
        }}
        className="border p-2 rounded"
      />
    </div>
  );
}
