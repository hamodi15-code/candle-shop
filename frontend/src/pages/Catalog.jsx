import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { listCategories, listProducts } from "../api/mockApi";
import "../styles/pages/Catalog.css";

/** Catalog page with search, category filter, and sort (Bootstrap + external SCSS). */
export default function Catalog() {
  const [cats, setCats] = useState([]);
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("title-asc");

  useEffect(() => {
    listCategories().then(setCats);
  }, []);
  useEffect(() => {
    listProducts({ q, categoryId: categoryId || "", sort }).then(setProducts);
  }, [q, categoryId, sort]);

  return (
    <div className="catalog-page">
      {/* Controls */}
      <div className="card mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-12 col-md-6 col-lg-4">
              <input
                className="form-control"
                placeholder="Search..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <div className="col-6 col-lg-4">
              <select
                className="form-select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                <option value="">All categories</option>
                {cats.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-lg-4">
              <select
                className="form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="title-asc">Title (A→Z)</option>
                <option value="price-asc">Price (Low→High)</option>
                <option value="price-desc">Price (High→Low)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3 catalog-grid">
        {products.map((p) => (
          <div className="col" key={p.id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
