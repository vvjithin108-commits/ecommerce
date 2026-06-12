import { useContext } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useContext(CartContext);
  
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const discountPercent = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleQuickAdd = (e) => {
    e.preventDefault(); // Prevent navigating to detail page on card click
    if (product.stockQuantity === 0) return;
    // Quick add using the first color and size
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : { name: "Default", hex: "#000" };
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 9;
    addToCart(product, defaultSize, defaultColor, 1);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const isOutOfStock = product.stockQuantity === 0;

  return (
    <div className="group relative glass-panel rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-brand-purple/10 border border-white/5 transition-all duration-500 flex flex-col h-full hover:-translate-y-2">
      {/* Product Image and Badges */}
      <div className="relative aspect-square overflow-hidden bg-dark-900 flex items-center justify-center">
        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute top-4 left-4 bg-brand-pink text-white text-xs font-black px-3 py-1 rounded-full z-10 tracking-wider">
            -{discountPercent}% OFF
          </span>
        )}

        {/* Featured / Best Seller Badge */}
        {!discountPercent && product.bestSeller && (
          <span className="absolute top-4 left-4 bg-brand-purple text-white text-xs font-black px-3 py-1 rounded-full z-10 tracking-wider">
            BEST SELLER
          </span>
        )}
        {!discountPercent && !product.bestSeller && product.featured && (
          <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-black px-3 py-1 rounded-full z-10 tracking-wider">
            FEATURED
          </span>
        )}

        {/* Out of Stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-dark-950/80 flex items-center justify-center z-10 backdrop-blur-xs">
            <span className="text-white font-black text-sm tracking-widest uppercase border-2 border-white/20 px-4 py-2 rounded-lg">
              SOLD OUT
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-dark-800/80 backdrop-blur-md flex items-center justify-center border border-white/10 hover:border-brand-pink text-gray-300 hover:text-brand-pink transition-all duration-300 scale-90 group-hover:scale-100 shadow-lg"
          aria-label="Toggle Wishlist"
        >
          <Heart
            className={`w-5 h-5 transition-transform duration-300 hover:scale-110 ${
              isWishlisted ? "fill-brand-pink text-brand-pink" : ""
            }`}
          />
        </button>

        {/* Sneaker Image */}
        <Link to={`/products/${product.id}`} className="w-full h-full flex items-center justify-center p-6">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="object-contain w-full h-full max-h-56 select-none transition-transform duration-700 ease-out group-hover:scale-115 group-hover:rotate-3"
          />
        </Link>

        {/* Quick Add Overlay */}
        {!isOutOfStock && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20 w-[85%]">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-white hover:bg-gray-100 text-dark-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-xs transition-all shadow-xl shadow-black/50 active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>QUICK ADD TO CART</span>
            </button>
          </div>
        )}
      </div>

      {/* Details Section */}
      <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-transparent to-dark-900/40">
        <span className="text-gray-400 text-xs uppercase tracking-widest font-heading mb-1.5">
          {product.category}
        </span>
        <Link to={`/products/${product.id}`}>
          <h3 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-brand-purple-light transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating and Reviews */}
        <div className="flex items-center space-x-1.5 mb-4">
          <div className="flex text-brand-gold">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-brand-gold text-brand-gold"
                    : "text-gray-600"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-medium">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Price Tag */}
        <div className="mt-auto flex items-baseline justify-between pt-3 border-t border-white/5">
          <div className="flex items-baseline space-x-2">
            <span className="text-white font-black text-xl font-heading">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-gray-500 line-through text-sm font-medium">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          {/* Stock Indicator */}
          {product.stockQuantity > 0 && product.stockQuantity <= 5 && (
            <span className="text-[10px] text-brand-pink font-bold uppercase tracking-wider animate-pulse">
              Only {product.stockQuantity} left
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
