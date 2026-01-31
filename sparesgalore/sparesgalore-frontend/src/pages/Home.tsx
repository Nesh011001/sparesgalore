import React, { useEffect, useState } from "react";
import { api } from "../api";
import type { Category, Product } from "../types";
import { useCart } from "../contexts/CartContext";

const Home: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, totalItems } = useCart();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get<Product[]>("products/"),
          api.get<Category[]>("categories/")
        ]);

        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Failed loading store data", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <div className="loader">Loading store...</div>;
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Spares Galore</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>
            Cart <span className="badge">{totalItems}</span>
          </li>
          <li className="nav-cta">Login</li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Quality Spare Parts, Simplified</h1>
        <p>All your spare parts in one place</p>
        <button className="primary-btn">Browse Products</button>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <header className="section-header">
          <h2>Browse Categories</h2>
        </header>

        <div className="category-list">
          {categories.map(cat => (
            <button
              key={cat.id}
              className="category-card"
              type="button"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products">
        <header className="section-header">
          <h2>Latest Products</h2>
        </header>

        <div className="product-grid">
          {products.map(product => (
            <article key={product.id} className="product-card">

              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />
              )}

              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="category">
                  {product.category?.name}
                </p>
                <p className="price">${product.price}</p>
              </div>

              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </article>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
