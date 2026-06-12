import { useState, useContext, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Heart, Star, ShoppingCart, ArrowLeft, ShieldCheck, RefreshCw, Truck } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, toggleWishlist } = useContext(CartContext);

  const product = products.find((p) => p.id === id);

  // States
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [activeImageMode, setActiveImageMode] = useState("normal"); // normal, rotated, mirrored
  const [addedMessage, setAddedMessage] = useState(false);

  // Set default configurations on mount/product load
  useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="py-24 text-center space-y-4">
        <span className="text-4xl">🔍</span>
        <h2 className="text-2xl font-bold text-white">Sneaker Not Found</h2>
        <p className="text-gray-400">The product you are trying to view does not exist in our catalog.</p>
        <Link to="/products" className="inline-block bg-brand-purple text-white px-6 py-2 rounded-xl">
          Back to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const discountPercent = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (product.stockQuantity === 0) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  const handleBuyNow = () => {
    if (product.stockQuantity === 0) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate("/checkout");
  };

  const isOutOfStock = product.stockQuantity === 0;

  // Render transformed images for mock gallery
  const getImageUrlByMode = () => {
    return product.imageUrl;
  };

  const getImageClass = () => {
    if (activeImageMode === "rotated") return "scale-100 rotate-12";
    if (activeImageMode === "mirrored") return "scale-x-[-1] scale-y-[1] rotate-[-5deg]";
    return "scale-100 rotate-[-10deg]"; // normal sneaker angle
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10">
      
      {/* Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm font-semibold mr-auto group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>BACK</span>
      </button>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Product Gallery */}
        <div className="lg:col-span-6 space-y-6">
          {/* Main Visual Frame */}
          <div className="aspect-square bg-dark-900 rounded-3xl overflow-hidden border border-white/5 flex items-center justify-center p-8 relative">
            
            {/* Sales Badge */}
            {discountPercent > 0 && (
              <span className="absolute top-6 left-6 bg-brand-pink text-white text-xs font-black px-3 py-1 rounded-full z-10 tracking-widest uppercase">
                -{discountPercent}% SALE
              </span>
            )}

            {/* Out of stock */}
            {isOutOfStock && (
              <div className="absolute inset-0 bg-dark-950/80 flex items-center justify-center z-10 backdrop-blur-xs">
                <span className="text-white font-black tracking-widest border-2 border-white/20 px-6 py-3 rounded-xl">
                  SOLD OUT
                </span>
              </div>
            )}

            {/* Main Image */}
            <img
              src={getImageUrlByMode()}
              alt={product.name}
              className={`object-contain w-full h-full max-h-80 drop-shadow-[0_25px_40px_rgba(170,59,255,0.3)] transition-all duration-700 select-none ${getImageClass()}`}
            />
          </div>

          {/* Thumbnails list */}
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setActiveImageMode("normal")}
              className={`aspect-square bg-dark-900 rounded-2xl border flex items-center justify-center p-4 transition-colors ${
                activeImageMode === "normal" ? "border-brand-purple bg-brand-purple/5" : "border-white/5 hover:border-white/15"
              }`}
            >
              <img src={product.imageUrl} alt="Normal View" className="object-contain max-h-16 rotate-[-5deg]" />
            </button>
            
            <button
              onClick={() => setActiveImageMode("rotated")}
              className={`aspect-square bg-dark-900 rounded-2xl border flex items-center justify-center p-4 transition-colors ${
                activeImageMode === "rotated" ? "border-brand-purple bg-brand-purple/5" : "border-white/5 hover:border-white/15"
              }`}
            >
              <img src={product.imageUrl} alt="Angled View" className="object-contain max-h-16 rotate-12" />
            </button>
            
            <button
              onClick={() => setActiveImageMode("mirrored")}
              className={`aspect-square bg-dark-900 rounded-2xl border flex items-center justify-center p-4 transition-colors ${
                activeImageMode === "mirrored" ? "border-brand-purple bg-brand-purple/5" : "border-white/5 hover:border-white/15"
              }`}
            >
              <img src={product.imageUrl} alt="Mirrored View" className="object-contain max-h-16 scale-x-[-1]" />
            </button>
          </div>
        </div>

        {/* Right Side: Product Details & Purchase Form */}
        <div className="lg:col-span-6 text-left space-y-6 flex flex-col justify-center">
          
          <div className="space-y-2">
            <span className="text-brand-purple-light text-xs font-bold uppercase tracking-widest">
              {product.category} COLLECTION
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white font-heading uppercase leading-tight">
              {product.name}
            </h1>
            
            {/* Reviews Stars */}
            <div className="flex items-center space-x-2.5 pt-1">
              <div className="flex text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-brand-gold text-brand-gold"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-300 font-semibold">{product.rating}</span>
              <span className="text-gray-500 text-xs">|</span>
              <span className="text-gray-400 text-xs hover:underline cursor-pointer">{product.reviewsCount} customer reviews</span>
            </div>
          </div>

          {/* Pricing Tag */}
          <div className="flex items-baseline space-x-3 pt-2">
            <span className="text-3xl md:text-4xl font-black text-white font-heading">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-gray-500 line-through text-lg font-medium">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed">
            {product.description}
          </p>

          <hr className="border-white/5" />

          {/* Options: Colors */}
          <div className="space-y-3">
            <span className="text-white font-bold text-xs uppercase tracking-widest font-heading">
              Select Color: <span className="text-brand-purple-light">{selectedColor?.name}</span>
            </span>
            <div className="flex space-x-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                    selectedColor?.name === color.name
                      ? "border-brand-purple scale-110 shadow-lg shadow-brand-purple/20"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex === "#ffffff" ? "#f3f4f6" : color.hex }}
                  aria-label={color.name}
                >
                  {selectedColor?.name === color.name && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        color.hex === "#ffffff" ? "bg-dark-950" : "bg-white"
                      }`}
                    ></span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Options: Sizes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold text-xs uppercase tracking-widest font-heading">
                Select US Men's Size
              </span>
              <span className="text-xs text-gray-500 underline hover:text-gray-300 cursor-pointer">Size Guide</span>
            </div>
            <div className="grid grid-cols-6 gap-2 max-w-sm">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 text-sm font-bold rounded-xl border transition-all ${
                    selectedSize === size
                      ? "border-brand-purple bg-brand-purple/15 text-brand-purple-light"
                      : "border-white/5 hover:border-white/15 text-gray-300 hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between border border-white/10 rounded-2xl px-4 py-3 bg-dark-900/60 sm:w-32">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-gray-400 hover:text-white text-xl font-bold"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="text-white font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-gray-400 hover:text-white text-xl font-bold"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-grow bg-dark-800 hover:bg-dark-700 text-white font-bold py-3.5 px-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all flex items-center justify-center space-x-2.5 ${
                  isOutOfStock ? "opacity-50 cursor-not-allowed" : "active:scale-98"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>ADD TO CART</span>
              </button>
            </div>

            {/* Buy Now & Wishlist */}
            <div className="flex gap-4 max-w-md">
              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className={`flex-grow bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-brand-purple/20 ${
                  isOutOfStock ? "opacity-50 cursor-not-allowed" : "active:scale-98"
                }`}
              >
                BUY IT NOW
              </button>
              
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 rounded-2xl border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? "border-brand-pink/30 bg-brand-pink/10 text-brand-pink"
                    : "border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                }`}
                aria-label="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-brand-pink" : ""}`} />
              </button>
            </div>
            
            {/* Added Message */}
            {addedMessage && (
              <div className="text-green-400 text-sm font-semibold flex items-center space-x-2 bg-green-500/10 border border-green-500/20 py-2.5 px-4 rounded-xl max-w-md animate-fadeIn">
                <span>✓ Added to Shopping Cart!</span>
                <Link to="/cart" className="underline font-bold text-white ml-auto hover:text-brand-purple-light">
                  View Cart
                </Link>
              </div>
            )}
          </div>

          <hr className="border-white/5" />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 pt-2 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
            <div className="flex flex-col items-center space-y-1.5 text-center">
              <Truck className="w-5 h-5 text-brand-purple-light" />
              <span>Free Shipping</span>
            </div>
            <div className="flex flex-col items-center space-y-1.5 text-center">
              <RefreshCw className="w-5 h-5 text-brand-purple-light" />
              <span>30 Day Returns</span>
            </div>
            <div className="flex flex-col items-center space-y-1.5 text-center">
              <ShieldCheck className="w-5 h-5 text-brand-purple-light" />
              <span>100% Genuine</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Layout */}
      <section className="bg-dark-900/30 p-8 rounded-3xl border border-white/5 text-left">
        <div className="flex border-b border-white/5 mb-6 space-x-8">
          {["description", "specifications", "shipping"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors ${
                activeTab === tab ? "border-b-2 border-brand-purple text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "description" && (
          <div className="space-y-4 text-gray-400 text-sm leading-relaxed max-w-3xl">
            <p>
              The {product.name} is engineered to optimize performance while maintaining luxury design parameters. It utilizes high-tensile mesh overlays that wrap your midfoot for robust horizontal stability, alongside a micro-perforated collar that controls heat and moisture transfer.
            </p>
            <p>
              Each component, from the eyelet reinforcements down to the lace tip, has been meticulously configured to minimize weight without sacrificing durability. Take your daily street routines to a premium category.
            </p>
          </div>
        )}

        {activeTab === "specifications" && (
          <div className="max-w-md">
            <table className="w-full text-sm text-left">
              <tbody>
                <tr className="border-b border-white/5 py-2">
                  <th className="text-gray-500 font-bold py-3 uppercase tracking-wider text-xs">Weight</th>
                  <td className="text-gray-300 py-3 font-semibold">10.4 oz (Size 9)</td>
                </tr>
                <tr className="border-b border-white/5 py-2">
                  <th className="text-gray-500 font-bold py-3 uppercase tracking-wider text-xs">Midsole Drop</th>
                  <td className="text-gray-300 py-3 font-semibold">8 mm</td>
                </tr>
                <tr className="border-b border-white/5 py-2">
                  <th className="text-gray-500 font-bold py-3 uppercase tracking-wider text-xs">Materials</th>
                  <td className="text-gray-300 py-3 font-semibold">AeroWoven Micro-mesh, Recycled Nitrile rubber</td>
                </tr>
                <tr className="border-b border-white/5 py-2">
                  <th className="text-gray-500 font-bold py-3 uppercase tracking-wider text-xs">Cushioning</th>
                  <td className="text-gray-300 py-3 font-semibold">CushionMax Responsive Nitro Foam</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="text-gray-400 text-sm leading-relaxed space-y-4 max-w-3xl">
            <p>
              We offer free standard ground shipping on all orders over $150. Orders are processed Monday through Friday (excluding national holidays) and typically ship out within 24-48 business hours.
            </p>
            <p>
              Standard Shipping takes 3-7 business days, while Express Shipping takes 1-3 business days. We support complete returns or exchanges in original condition within 30 days of purchase.
            </p>
          </div>
        )}
      </section>

    </div>
  );
}
