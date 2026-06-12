import { useContext } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingCart, Star } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist, toggleWishlist, moveToCart } = useContext(CartContext);

  const handleMoveToCart = (product) => {
    // Select first size and color as default
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : { name: "Default", hex: "#000" };
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 9;
    moveToCart(product, defaultSize, defaultColor);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black text-white uppercase font-heading">
          MY <span className="text-gradient-purple">WISHLIST</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Save your favorite sneakers and move them directly to the cart when you're ready to buy.
        </p>
      </div>

      {wishlist.length === 0 ? (
        /* Empty Wishlist State */
        <div className="glass-panel p-16 rounded-3xl text-center space-y-6 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink mx-auto">
            <Heart className="w-8 h-8 fill-brand-pink" />
          </div>
          <div className="space-y-2">
            <h3 className="text-white font-bold text-2xl font-heading">Your Wishlist is Empty</h3>
            <p className="text-gray-400 text-sm">
              Keep track of sneakers you love by clicking the heart icon on any card or product page.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-8 py-3.5 rounded-2xl text-sm transition-all"
          >
            EXPLORE COLLECTIONS
          </Link>
        </div>
      ) : (
        /* Wishlist Items Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => {
            const isOutOfStock = product.stockQuantity === 0;

            return (
              <div
                key={product.id}
                className="group relative glass-panel rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-brand-purple/5 border border-white/5 transition-all duration-300 flex flex-col h-full"
              >
                {/* Visual Image container */}
                <div className="relative aspect-square bg-dark-900 flex items-center justify-center p-6">
                  {/* Remove Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center border border-white/10 hover:border-brand-pink text-gray-400 hover:text-brand-pink transition-colors"
                    aria-label="Remove from Wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-dark-950/80 flex items-center justify-center z-10">
                      <span className="text-white font-black text-xs tracking-widest border border-white/20 px-3 py-1.5 rounded-lg">
                        SOLD OUT
                      </span>
                    </div>
                  )}

                  <Link to={`/products/${product.id}`} className="w-full h-full flex items-center justify-center">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="object-contain w-full h-full max-h-40 rotate-[-5deg] group-hover:rotate-0 group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col flex-grow text-left">
                  <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">
                    {product.category}
                  </span>
                  
                  <Link to={`/products/${product.id}`}>
                    <h4 className="text-white font-bold text-base hover:text-brand-purple-light transition-colors line-clamp-1 mb-1.5">
                      {product.name}
                    </h4>
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center space-x-1.5 mb-4">
                    <div className="flex text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(product.rating)
                              ? "fill-brand-gold text-brand-gold"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-400 font-semibold">{product.rating}</span>
                  </div>

                  <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between gap-4">
                    <span className="text-white font-black text-lg font-heading">${product.price.toFixed(2)}</span>
                    
                    {/* Add to Cart button */}
                    {!isOutOfStock && (
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-2 px-4 rounded-xl flex items-center justify-center space-x-1.5 text-xs transition-all active:scale-95 shadow-md shadow-brand-purple/10"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add To Cart</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
