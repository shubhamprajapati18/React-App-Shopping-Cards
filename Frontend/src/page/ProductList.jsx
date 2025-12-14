import { useState } from "react";
import products from "../products";
import ProductCard from "../components/ui/ProductCard";
import CategoryFilter from "../components/shared/CategoryFilter";
import Navbar from "../components/shared/Navbar";


const ProductList = () => {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((item) => item.category === category);

  return (
    <div className="container">
      <header className="header">
        <h1>Designed by</h1>
        <p>Shubham Prajapati</p>
      </header>

      <CategoryFilter selected={category} onChange={setCategory} />

      <div className="grid">
        {filteredProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
