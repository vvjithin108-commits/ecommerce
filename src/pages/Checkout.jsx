import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { CreditCard, ShoppingBag, Truck, CheckCircle, ArrowRight } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, placeOrder } = useContext(CartContext);
  const { user } = useUser();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      // Allow a brief moment, then redirect to products
      const timer = setTimeout(() => {
        if (cart.length === 0) navigate("/products");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [cart, navigate]);

  // Form states
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("United States");
  const [phone, setPhone] = useState("");

  // Payment placeholder states
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);

  // Auto-populate user name from Clerk
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
    }
  }, [user]);

  // Price calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const isFreeShipping = subtotal > 150;
  const shipping = isFreeShipping ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!fullName || !address || !city || !zip || !phone) {
      alert("Please fill in all shipping details.");
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const orderData = {
        userEmail: user?.primaryEmailAddress?.emailAddress || "guest@phenox.com",
        items: cart,
        subtotal,
        tax,
        shipping,
        total,
        shippingDetails: {
          fullName,
          address,
          city,
          zip,
          country,
          phone
        }
      };

      const placed = placeOrder(orderData);
      setSuccessOrder(placed);
      setIsSubmitting(false);
    }, 2000);
  };

  // Render Success screen
  if (successOrder) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div className="space-y-2.5">
          <h2 className="text-3xl font-black text-white font-heading uppercase">ORDER PLACED!</h2>
          <p className="text-gray-400 text-sm">
            Thank you for shopping at Phenox. Your order <strong className="text-white">#{successOrder.orderId}</strong> has been received and is being processed.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl text-left text-xs text-gray-400 space-y-2">
          <p>Estimated Delivery: <strong>3-5 Business Days</strong></p>
          <p>Confirmation sent to: <strong>{successOrder.userEmail}</strong></p>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all"
        >
          <span>VIEW ORDER HISTORY</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="py-24 text-center space-y-4">
        <span className="text-4xl">🛒</span>
        <h2 className="text-2xl font-bold text-white">Your Cart is Empty</h2>
        <p className="text-gray-400">Redirecting to shop...</p>
        <Link to="/products" className="inline-block bg-brand-purple text-white px-6 py-2 rounded-xl">
          Browse Sneakers
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black text-white uppercase font-heading">
          SECURE <span className="text-gradient-purple">CHECKOUT</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Please enter your delivery address and payment credentials to complete the purchase.
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: Forms (8cols) */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* Shipping Form Panel */}
          <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6">
            <h3 className="text-white font-bold text-lg font-heading tracking-wide border-b border-white/5 pb-4 flex items-center space-x-2.5">
              <Truck className="w-5 h-5 text-brand-purple-light" />
              <span>SHIPPING ADDRESS</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full name */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Phone number */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +1 (555) 000-1234"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Address */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 123 Luxury Sneaker Blvd, Suite 400"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* City */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* ZIP */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">ZIP / Postal Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 10001"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>
            </div>
          </div>

          {/* Payment Panel */}
          <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6">
            <h3 className="text-white font-bold text-lg font-heading tracking-wide border-b border-white/5 pb-4 flex items-center space-x-2.5">
              <CreditCard className="w-5 h-5 text-brand-purple-light" />
              <span>PAYMENT DETAILS (TEST DEMO)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card number */}
              <div className="space-y-2 md:col-span-3">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Credit Card Number</label>
                <input
                  type="text"
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Expiry */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* CVV */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">CVV Code</label>
                <input
                  type="text"
                  placeholder="xxx"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>
            </div>
            
            <p className="text-[10px] text-gray-500 font-semibold italic">
              * Payment is simulated. You do not need to provide real billing information.
            </p>
          </div>

        </div>

        {/* Right Side: Order Summary & Review (4cols) */}
        <div className="lg:col-span-4 bg-dark-900/40 border border-white/5 p-8 rounded-3xl text-left space-y-6 sticky top-24">
          <h3 className="text-white font-bold text-xl font-heading tracking-wide border-b border-white/5 pb-4">
            ORDER ITEMS
          </h3>

          {/* List items being bought */}
          <div className="max-h-48 overflow-y-auto divide-y divide-white/5 pr-2 space-y-3">
            {cart.map((item) => (
              <div key={item.cartItemId} className="flex items-center justify-between gap-3 pt-3 first:pt-0">
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 bg-dark-900 rounded-xl border border-white/5 flex items-center justify-center p-1 flex-shrink-0">
                    <img src={item.imageUrl} alt={item.name} className="object-contain max-h-10" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold text-xs line-clamp-1">{item.name}</h5>
                    <span className="text-[10px] text-gray-400">Size: {item.size} | Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="text-white font-black text-xs">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <hr className="border-white/5" />

          {/* Totals */}
          <div className="space-y-3.5 text-xs">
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
                {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
          </div>

          <hr className="border-white/5" />

          <div className="flex justify-between items-baseline">
            <span className="text-white font-bold text-sm font-heading font-semibold">TOTAL</span>
            <span className="text-brand-purple-light text-xl font-black font-heading">
              ${total.toFixed(2)}
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-brand-purple/20 ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : "active:scale-98"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>COMPILING ORDER...</span>
              </div>
            ) : (
              <span>PLACE ORDER</span>
            )}
          </button>

          <Link
            to="/cart"
            className="block text-center text-xs text-gray-400 hover:text-white font-semibold mt-4"
          >
            Return to Shopping Bag
          </Link>
        </div>

      </form>

    </div>
  );
}
