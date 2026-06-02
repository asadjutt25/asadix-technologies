import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "specs">("description");

  useEffect(() => {
    if (id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Product not found");
          return res.json();
        })
        .then((data) => {
          setProduct(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [id]);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-5">
            <div className="absolute inset-0 rounded-full border-2 border-gray-100" />
            <div className="absolute inset-0 rounded-full border-2 border-t-primary border-r-secondary border-b-transparent border-l-transparent animate-spin" />
            <div className="absolute inset-3 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
              <span className="text-xl">📦</span>
            </div>
          </div>
          <p className="text-text-muted font-medium">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center pt-20 px-4">
        <div className="text-center p-10 rounded-2xl bg-white border border-accent/20 shadow-sm max-w-md">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-text-dark mb-2">
            Product Not Found
          </h2>
          <p className="text-text-muted text-sm mb-6">
            {error || "The product you're looking for doesn't exist."}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors text-sm font-semibold"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const discountPrice = (product.price * 1.2).toFixed(2);

  return (
    <div className="min-h-screen bg-bg pt-24 md:pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
          <Link to="/" className="hover:text-primary transition-colors hover-underline">
            Home
          </Link>
          <svg className="w-3.5 h-3.5 text-text-light" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <Link to="/products" className="hover:text-primary transition-colors hover-underline">
            Products
          </Link>
          <svg className="w-3.5 h-3.5 text-text-light" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-text-dark truncate max-w-[180px] font-medium">
            {product.title}
          </span>
        </nav>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Image Column */}
          <div className="space-y-4">
            <div className="relative rounded-2xl bg-white border border-gray-100 shadow-sm p-8 flex items-center justify-center aspect-square overflow-hidden group">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-secondary/5" />
              <img
                src={product.image}
                alt={product.title}
                className="relative max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="badge badge-primary">{product.category}</span>
              </div>
              {/* Discount badge */}
              <div className="absolute top-4 right-4">
                <span className="badge text-[10px] font-bold bg-accent/20 text-accent border border-accent/30">
                  20% OFF
                </span>
              </div>
            </div>

            {/* Thumbnails placeholder */}
            <div className="grid grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl bg-white border overflow-hidden flex items-center justify-center p-2 cursor-pointer transition-all duration-300 ${
                    i === 0 ? "border-primary shadow-md shadow-primary/15" : "border-gray-100 hover:border-primary/30"
                  }`}
                >
                  <img
                    src={product.image}
                    alt={`View ${i + 1}`}
                    className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div className="flex flex-col justify-start">
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-bold text-text-dark mb-4 leading-tight">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(product.rating.rate) ? "star-filled" : "star-empty"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-text-dark font-semibold text-sm">
                {product.rating.rate}
              </span>
              <span className="text-text-muted text-sm">
                ({product.rating.count} reviews)
              </span>
              <span className="ml-auto text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg font-medium">
                ✓ In Stock
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-lg text-text-light line-through">
                ${discountPrice}
              </span>
              <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg">
                Save 20%
              </span>
            </div>

            {/* Tabs */}
            <div className="mb-5">
              <div className="flex gap-1 mb-4 bg-bg rounded-xl p-1 w-fit">
                {(["description", "specs"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-white text-primary shadow-sm"
                        : "text-text-muted hover:text-text-dark"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {activeTab === "description" ? (
                <p className="text-text-muted leading-relaxed text-sm">
                  {product.description}
                </p>
              ) : (
                <div className="space-y-2">
                  {[
                    { label: "Category", value: product.category },
                    { label: "Rating", value: `${product.rating.rate} / 5` },
                    { label: "Reviews", value: product.rating.count.toString() },
                    { label: "Availability", value: "In Stock" },
                    { label: "Delivery", value: "Free Shipping" },
                    { label: "Warranty", value: "1 Year" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between py-2 border-b border-gray-50 text-sm">
                      <span className="text-text-muted">{spec.label}</span>
                      <span className="text-text-dark font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-semibold text-text-muted uppercase tracking-wider">
                Qty:
              </span>
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-bg hover:bg-primary/10 text-text-dark hover:text-primary transition-all flex items-center justify-center font-bold text-lg"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold text-text-dark text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-bg hover:bg-primary/10 text-text-dark hover:text-primary transition-all flex items-center justify-center font-bold text-lg"
                >
                  +
                </button>
              </div>
              <span className="text-text-muted text-sm">
                Total:{" "}
                <span className="font-bold text-primary">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  addedToCart
                    ? "bg-green-500 text-white shadow-lg shadow-green-500/25"
                    : "btn-primary"
                }`}
              >
                {addedToCart ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>
              <Link
                to="/products"
                className="btn-secondary flex-1 py-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Products
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: "🚚", title: "Free Shipping", sub: "On all orders" },
                { icon: "🛡️", title: "1 Year Warranty", sub: "Full guarantee" },
                { icon: "↩️", title: "Easy Returns", sub: "30-day policy" },
              ].map((badge) => (
                <div
                  key={badge.title}
                  className="p-3 rounded-xl bg-white border border-gray-100 text-center hover:border-primary/20 transition-colors"
                >
                  <div className="text-xl mb-1">{badge.icon}</div>
                  <p className="text-xs font-semibold text-text-dark">{badge.title}</p>
                  <p className="text-[10px] text-text-light">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}