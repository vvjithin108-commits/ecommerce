import { useContext } from "react";
import { useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { User, Package, Calendar, Mail, ShieldAlert, ChevronRight } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Dashboard() {
  const { user } = useUser();
  const { orders } = useContext(CartContext);

  // Filter orders for the logged-in user
  // In a real database we check user ID, here we check orders matching their email or list all orders for simplicity
  const userOrders = orders.filter(
    (order) => order.userEmail === user?.primaryEmailAddress?.emailAddress
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black text-white uppercase font-heading">
          CUSTOMER <span className="text-gradient-purple">DASHBOARD</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Manage your account details and view your sneaker order history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Profile Details (4cols) */}
        <aside className="lg:col-span-4 bg-dark-900/40 p-8 rounded-3xl border border-white/5 space-y-6 text-left">
          
          <div className="flex flex-col items-center text-center space-y-4 pb-6 border-b border-white/5">
            {/* Avatar */}
            {user?.imageUrl ? (
              <img
                src={user.imageUrl}
                alt={user.fullName || "User Profile"}
                className="w-24 h-24 rounded-full border-2 border-brand-purple object-cover shadow-lg shadow-brand-purple/20"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple-light border-2 border-brand-purple">
                <User className="w-10 h-10" />
              </div>
            )}

            <div>
              <h3 className="text-white font-bold text-xl font-heading">{user?.fullName}</h3>
              <span className="text-xs bg-brand-purple/15 text-brand-purple-light font-bold px-3 py-1 rounded-full uppercase tracking-wider mt-1.5 inline-block">
                Phenox Member
              </span>
            </div>
          </div>

          {/* User Info Details */}
          <div className="space-y-4 text-sm">
            <div className="flex items-center space-x-3 text-gray-400">
              <Mail className="w-4.5 h-4.5 text-brand-purple-light flex-shrink-0" />
              <div className="overflow-hidden">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Email Address</p>
                <p className="text-white font-medium truncate">{user?.primaryEmailAddress?.emailAddress}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-gray-400">
              <Calendar className="w-4.5 h-4.5 text-brand-purple-light flex-shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Joined Phenox</p>
                <p className="text-white font-medium">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long" }) : "N/A"}
                </p>
              </div>
            </div>
          </div>

          <hr className="border-white/5" />

          {/* Admin shortcut if needed */}
          <Link
            to="/admin"
            className="w-full bg-dark-800 hover:bg-dark-700 text-white font-semibold py-2.5 rounded-xl border border-white/10 text-center block text-sm transition-all"
          >
            Go to Admin Panel
          </Link>

        </aside>

        {/* Right Side: Order History (8cols) */}
        <section className="lg:col-span-8 space-y-6 text-left">
          
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="text-white font-bold text-xl font-heading tracking-wide">
              ORDER HISTORY
            </h3>
            <span className="text-xs text-gray-400">{userOrders.length} orders found</span>
          </div>

          {userOrders.length === 0 ? (
            <div className="glass-panel p-12 rounded-3xl text-center space-y-5">
              <div className="w-14 h-14 bg-dark-800 rounded-full flex items-center justify-center text-gray-400 mx-auto">
                <Package className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-bold text-lg font-heading">No Orders Yet</h4>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">
                  Your purchase history is currently empty. Get ready for your next sneaker collection today.
                </p>
              </div>
              <Link
                to="/products"
                className="inline-block bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-6 py-2.5 rounded-xl text-sm"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {userOrders.map((order) => (
                <div
                  key={order.orderId}
                  className="glass-panel rounded-3xl overflow-hidden border border-white/5"
                >
                  {/* Order Top Bar */}
                  <div className="bg-dark-900/60 p-5 border-b border-white/5 flex flex-wrap justify-between items-center gap-4 text-sm">
                    <div className="flex items-center space-x-6">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">ORDER PLACED</p>
                        <p className="text-white font-semibold">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">TOTAL PRICE</p>
                        <p className="text-brand-purple-light font-black">${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest text-right">ORDER STATUS</p>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mt-0.5 ${
                          order.status === "Delivered"
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : order.status === "Shipped"
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <span className="text-gray-600 font-medium text-xs">#{order.orderId}</span>
                    </div>
                  </div>

                  {/* Order Items List */}
                  <div className="p-6 divide-y divide-white/5 space-y-4">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-4 ${
                          idx > 0 ? "pt-4" : ""
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-14 h-14 rounded-xl bg-dark-900 flex items-center justify-center p-1.5 border border-white/5 flex-shrink-0">
                            <img src={item.imageUrl} alt={item.name} className="object-contain max-h-12" />
                          </div>
                          <div>
                            <h5 className="text-white font-bold text-sm line-clamp-1">{item.name}</h5>
                            <div className="flex items-center space-x-3 text-xs text-gray-400 font-semibold mt-1">
                              <span>Size: <strong className="text-white">{item.size}</strong></span>
                              <span className="flex items-center space-x-1">
                                <span>Color:</span>
                                <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: item.color.hex === "#ffffff" ? "#f3f4f6" : item.color.hex }}></span>
                              </span>
                              <span>Qty: <strong className="text-white">{item.quantity}</strong></span>
                            </div>
                          </div>
                        </div>

                        <span className="text-white font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address Footer */}
                  <div className="bg-dark-900/20 p-4 px-6 border-t border-white/5 text-xs text-gray-400 flex justify-between items-center">
                    <span>Shipped to: <strong>{order.shippingDetails?.fullName}</strong> ({order.shippingDetails?.address}, {order.shippingDetails?.city})</span>
                    <span className="text-gray-500 font-semibold">{order.shippingDetails?.phone}</span>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

      </div>

    </div>
  );
}
