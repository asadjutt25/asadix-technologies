import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"];

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...products];
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating.rate - a.rating.rate);
    setFiltered(result);
  }, [products, activeCategory, searchQuery, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-5">
            <div className="absolute inset-0 rounded-full border-2 border-gray-100" />
            <div className="absolute inset-0 rounded-full border-2 border-t-primary border-r-secondary border-b-transparent border-l-transparent animate-spin" />
            <div className="absolute inset-3 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
              <span className="text-xl">🛍️</span>
            </div>
          </div>
          <p className="text-text-muted font-medium">Loading products...</p>
          <p className="text-text-light text-sm mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center pt-20 px-4">
        <div className="text-center p-10 rounded-2xl bg-white border border-accent/20 shadow-sm max-w-md">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-text-dark mb-2">
            Failed to Load Products
          </h2>
          <p className="text-text-muted text-sm mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary px-7 py-3 rounded-xl font-semibold text-sm"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* ===== HERO ===== */}
      <section className="relative pt-32 md:pt-40 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-bg to-secondary/10" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(95,75,139,0.07) 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge badge-primary mb-5 animate-fade-in-down">
            Our Catalog
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-5 text-text-dark animate-fade-in-up delay-100">
            Products &{" "}
            <span className="gradient-text">Solutions</span>
          </h1>
          <div className="section-divider mb-5" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed animate-fade-in-up delay-200">
            Explore our curated collection of technology products designed to
            meet your business needs.
          </p>
        </div>
      </section>

      {/* ===== FILTERS ===== */}
      <section className="sticky top-16 md:top-20 z-30 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg border border-gray-200 text-text-dark text-sm placeholder-text-light outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-bg border border-gray-200 text-text-dark text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap capitalize transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-bg text-text-muted hover:bg-primary/10 hover:text-primary border border-gray-200"
                }`}
              >
                {cat === "all" ? "All Products" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT GRID ===== */}
      <section className="py-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <p className="text-text-muted text-sm mb-6">
            Showing{" "}
            <span className="font-semibold text-text-dark">{filtered.length}</span>{" "}
            products
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-text-dark mb-2">
                No products found
              </h3>
              <p className="text-text-muted text-sm mb-5">
                Try adjusting your search or filter criteria.
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product, idx) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="product-card group rounded-2xl bg-white border border-gray-100 overflow-hidden hover:border-secondary/50 shadow-sm flex flex-col"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {/* Image */}
                  <div className="relative aspect-square p-6 bg-bg flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-image max-w-full max-h-full object-contain"
                    />
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="badge badge-primary text-[10px]">
                        {product.category}
                      </span>
                    </div>
                    {/* View overlay */}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-primary text-xs font-semibold shadow-lg translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                        View Details →
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1 border-t border-gray-50">
                    <h3 className="font-semibold text-text-dark text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors leading-snug">
                      {product.title}
                    </h3>
                    <p className="text-text-light text-xs line-clamp-2 mb-3 flex-1 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="text-xl font-bold text-primary">
                        ${product.price.toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 star-filled" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-text-muted text-xs font-medium">
                          {product.rating.rate}
                        </span>
                        <span className="text-text-light text-xs">
                          ({product.rating.count})
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}