import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Price calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const isFreeShipping = subtotal > 150 || subtotal === 0;
  const shipping = isFreeShipping ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  const handleQtyDecrease = (item) => {
    if (item.quantity > 1) {
      updateCartQuantity(item.cartItemId, item.quantity - 1);
    }
  };

  const handleQtyIncrease = (item) => {
    updateCartQuantity(item.cartItemId, item.quantity + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black text-white uppercase font-heading">
          SHOPPING <span className="text-gradient-purple">BAG</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          You have {cart.reduce((a, c) => a + c.quantity, 0)} items in your cart.
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty Cart State */
        <div className="glass-panel p-16 rounded-3xl text-center space-y-6 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple-light mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-white font-bold text-2xl font-heading">Your Cart is Empty</h3>
            <p className="text-gray-400 text-sm">
              Looks like you haven't added any Phenox premium sneakers to your bag yet.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-8 py-3.5 rounded-2xl text-sm transition-all"
          >
            START SHOPPING
          </Link>
        </div>
      ) : (
        /* Cart items table/flex layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side: Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.cartItemId}
                className="glass-panel p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-white/10 transition-colors text-left"
              >
                {/* Image & Title */}
                <div className="flex items-center space-x-5 w-full sm:w-auto">
                  <div className="w-20 h-20 rounded-2xl bg-dark-900 flex items-center justify-center p-2.5 border border-white/5 flex-shrink-0">
                    <img src={item.imageUrl} alt={item.name} className="object-contain max-h-16 rotate-[-5deg]" />
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">{item.category}</span>
                    <Link to={`/products/${item.id}`}>
                      <h4 className="text-white font-bold text-base hover:text-brand-purple-light transition-colors line-clamp-1">{item.name}</h4>
                    </Link>
                    
                    {/* Item Customizations */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs text-gray-400 font-semibold">
                      <div className="flex items-center space-x-1">
                        <span>Size:</span>
                        <span className="text-white">{item.size}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span>Color:</span>
                        <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: item.color.hex === "#ffffff" ? "#f3f4f6" : item.color.hex }}></span>
                        <span className="text-white">{item.color.name}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price & Quantity Adjustments */}
                <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
                  {/* Qty Controls */}
                  <div className="flex items-center space-x-3 bg-dark-800 border border-white/10 px-3 py-1.5 rounded-xl">
                    <button
                      onClick={() => handleQtyDecrease(item)}
                      className="text-gray-400 hover:text-white"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-white font-bold text-sm min-w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleQtyIncrease(item)}
                      className="text-gray-400 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-right min-w-[70px]">
                    <span className="text-white font-black font-heading text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    {item.quantity > 1 && (
                      <p className="text-[10px] text-gray-500">${item.price.toFixed(2)} each</p>
                    )}
                  </div>

                  {/* Trash button */}
                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="text-gray-400 hover:text-brand-pink p-1.5 hover:bg-brand-pink/10 rounded-lg transition-all"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Right Side: Order Summary Card */}
          <div className="lg:col-span-4 bg-dark-900/40 border border-white/5 p-8 rounded-3xl text-left space-y-6 sticky top-24">
            <h3 className="text-white font-bold text-xl font-heading tracking-wide border-b border-white/5 pb-4">
              ORDER SUMMARY
            </h3>

            <div className="space-y-4.5 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-gray-400">
                <span>Estimated Tax (8%)</span>
                <span className="text-white font-semibold">${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-white font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-400 font-bold uppercase tracking-wider text-xs">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              
              {/* Shipping Threshold indicator */}
              {!isFreeShipping && (
                <div className="bg-brand-purple/10 text-brand-purple-light p-3 rounded-xl text-xs font-semibold mt-1">
                  Add <span className="text-white">${(150 - subtotal).toFixed(2)}</span> more to unlock FREE SHIPPING!
                </div>
              )}
            </div>

            <hr className="border-white/5" />

            <div className="flex justify-between items-baseline">
              <span className="text-white font-bold text-base font-heading">TOTAL</span>
              <span className="text-brand-purple-light text-2xl font-black font-heading">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2.5 transition-all shadow-lg shadow-brand-purple/20 active:scale-98"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </button>

            <Link
              to="/products"
              className="block text-center text-xs text-gray-400 hover:text-white font-semibold transition-colors"
            >
              CONTINUE SHOPPING
            </Link>
          </div>

        </div>
      )}

    </div>
  );
}
