import { useEffect, useState } from "react";
import { api } from "../services/api";
import ProductCard from "./ProductCard";
import { Dropdown } from "primereact/dropdown";

export default function ProductList({ newProduct }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    api.get("/products").then(res => setProducts(res.data));
    api.get("/products/categories").then(res =>
      setCategories(["all", ...res.data])
    );
  }, []);

  useEffect(() => {
    if (newProduct) {
      setProducts(prev => [...prev, newProduct]);
    }
  }, [newProduct]);

  const filteredProducts =
    selectedCategory && selectedCategory !== "all"
      ? products.filter(p => p.category === selectedCategory)
      : products;

  return (
    <>
      <Dropdown
        value={selectedCategory}
        options={categories}
        onChange={(e) => setSelectedCategory(e.value)}
        placeholder="Filtrar por categoria"
        className="mb-4"
      />

      <div className="grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="col-12 md:col-4 lg:col-3">
            <div className="h-full">
              <ProductCard product={product} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
