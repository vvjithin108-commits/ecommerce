import { useState, useContext, useEffect } from "react";
import { Plus, Edit2, Trash2, Package, ShoppingBag, DollarSign, ListOrdered, CheckCircle, ArrowRight } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function AdminDashboard() {
  const { products, orders, addProduct, editProduct, deleteProduct, updateOrderStatus } = useContext(CartContext);
  
  // Tab states: products, form, orders, inventory
  const [activeTab, setActiveTab] = useState("products");
  
  // Edit states
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formOriginalPrice, setFormOriginalPrice] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formCategory, setFormCategory] = useState("Running");
  const [formStock, setFormStock] = useState("");
  const [formImagePath, setFormImagePath] = useState("nebula-run.jpg");
  const [formSizes, setFormSizes] = useState([8, 9, 10, 11, 12]);
  const [formColors, setFormColors] = useState([
    { name: "Volt Glow", hex: "#bef264" },
    { name: "Midnight Black", hex: "#111827" }
  ]);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const imageOptions = [
    { name: "Nebula Run (Volt Green)", filename: "nebula-run.jpg" },
    { name: "Stealth Court (Red/Black)", filename: "stealth-court.jpg" },
    { name: "Retro Aura (Purple/Pink)", filename: "retro-aura.jpg" },
    { name: "Oasis Knit (Sand/Tan)", filename: "oasis-knit.jpg" },
    { name: "Ignite Pro (Crimson/Red)", filename: "ignite-pro.jpg" },
    { name: "Glide Max (Blue/Sleek)", filename: "glide-max.jpg" },
    { name: "Vertex Hiker (Brown Leather)", filename: "vertex-hiker.jpg" },
    { name: "Street Flow (Tan Minimalist)", filename: "street-flow.jpg" }
  ];

  // Set form when editing changes
  const startEdit = (product) => {
    setEditingId(product.id);
    setFormName(product.name);
    setFormPrice(product.price.toString());
    setFormOriginalPrice(product.originalPrice.toString());
    setFormDescription(product.description);
    setFormCategory(product.category);
    setFormStock(product.stockQuantity.toString());
    setFormImagePath(product.imagePath || "nebula-run.jpg");
    setFormSizes(product.sizes);
    setFormColors(product.colors);
    setActiveTab("form");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    clearForm();
    setActiveTab("products");
  };

  const clearForm = () => {
    setFormName("");
    setFormPrice("");
    setFormOriginalPrice("");
    setFormDescription("");
    setFormCategory("Running");
    setFormStock("");
    setFormImagePath("nebula-run.jpg");
    setFormSizes([8, 9, 10, 11, 12]);
    setFormColors([
      { name: "Volt Glow", hex: "#bef264" },
      { name: "Midnight Black", hex: "#111827" }
    ]);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formName || !formPrice || !formStock) {
      alert("Please fill in required fields.");
      return;
    }

    const priceNum = parseFloat(formPrice);
    const origPriceNum = formOriginalPrice ? parseFloat(formOriginalPrice) : priceNum;
    const stockNum = parseInt(formStock);

    const productPayload = {
      id: editingId || `prod-${Date.now()}`,
      name: formName,
      description: formDescription,
      price: priceNum,
      originalPrice: origPriceNum,
      imagePath: formImagePath,
      imageUrl: "", // resolved in context
      category: formCategory,
      rating: editingId ? (products.find(p => p.id === editingId)?.rating || 4.5) : 4.5,
      reviewsCount: editingId ? (products.find(p => p.id === editingId)?.reviewsCount || 10) : 10,
      sizes: formSizes,
      colors: formColors,
      stockQuantity: stockNum,
      featured: editingId ? (products.find(p => p.id === editingId)?.featured || false) : false,
      trending: editingId ? (products.find(p => p.id === editingId)?.trending || false) : false,
      bestSeller: editingId ? (products.find(p => p.id === editingId)?.bestSeller || false) : false
    };

    if (editingId) {
      editProduct(productPayload);
      setFeedbackMsg("Product updated successfully!");
      setEditingId(null);
    } else {
      addProduct(productPayload);
      setFeedbackMsg("Product added successfully!");
    }

    clearForm();
    setTimeout(() => {
      setFeedbackMsg("");
      setActiveTab("products");
    }, 1500);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  // Inventory adjustment state
  const [tempStock, setTempStock] = useState({});
  const handleStockChange = (productId, val) => {
    setTempStock(prev => ({ ...prev, [productId]: val }));
  };

  const handleSaveStock = (product) => {
    const newStockVal = tempStock[product.id];
    if (newStockVal === undefined || newStockVal === "") return;
    const updated = {
      ...product,
      stockQuantity: parseInt(newStockVal)
    };
    editProduct(updated);
    setTempStock(prev => {
      const copy = { ...prev };
      delete copy[product.id];
      return copy;
    });
    alert(`Stock level for ${product.name} updated!`);
  };

  // Quick stats calculation
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSalesCount = orders.length;
  const outOfStockCount = products.filter(p => p.stockQuantity === 0).length;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black text-white uppercase font-heading">
          ADMIN <span className="text-gradient-purple">DASHBOARD</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Overview of storefront metrics, inventory, product lists, and customer orders.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl flex items-center space-x-4.5 text-left">
          <div className="bg-brand-purple/10 p-3.5 rounded-xl text-brand-purple-light">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-black tracking-wider">Total Sales</p>
            <h4 className="text-2xl font-black text-white">${totalRevenue.toFixed(2)}</h4>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center space-x-4.5 text-left">
          <div className="bg-brand-purple/10 p-3.5 rounded-xl text-brand-purple-light">
            <ListOrdered className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-black tracking-wider">Orders Placed</p>
            <h4 className="text-2xl font-black text-white">{totalSalesCount}</h4>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center space-x-4.5 text-left">
          <div className="bg-brand-purple/10 p-3.5 rounded-xl text-brand-purple-light">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-black tracking-wider">Total Products</p>
            <h4 className="text-2xl font-black text-white">{products.length}</h4>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center space-x-4.5 text-left">
          <div className="bg-brand-purple/10 p-3.5 rounded-xl text-brand-purple-light">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-black tracking-wider">Out of Stock</p>
            <h4 className="text-2xl font-black text-white">{outOfStockCount}</h4>
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-white/5 space-x-8 text-sm">
        <button
          onClick={() => { setActiveTab("products"); setEditingId(null); }}
          className={`pb-4 font-bold uppercase tracking-wider transition-colors ${
            activeTab === "products" && !editingId ? "border-b-2 border-brand-purple text-white" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          Manage Products
        </button>
        <button
          onClick={() => { setActiveTab("form"); }}
          className={`pb-4 font-bold uppercase tracking-wider transition-colors ${
            activeTab === "form" ? "border-b-2 border-brand-purple text-white" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          {editingId ? "Edit Product" : "Add Product"}
        </button>
        <button
          onClick={() => { setActiveTab("orders"); setEditingId(null); }}
          className={`pb-4 font-bold uppercase tracking-wider transition-colors ${
            activeTab === "orders" ? "border-b-2 border-brand-purple text-white" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          View Orders ({orders.length})
        </button>
        <button
          onClick={() => { setActiveTab("inventory"); setEditingId(null); }}
          className={`pb-4 font-bold uppercase tracking-wider transition-colors ${
            activeTab === "inventory" ? "border-b-2 border-brand-purple text-white" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          Manage Inventory
        </button>
      </div>

      {/* Tab: Products List */}
      {activeTab === "products" && (
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-dark-900/60 border-b border-white/5 text-gray-400 font-bold uppercase tracking-wider text-xs">
                  <th className="p-5">Sneaker</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Stock Level</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-dark-900/20 transition-colors">
                    <td className="p-5 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-dark-900 rounded-xl border border-white/5 flex items-center justify-center p-1 flex-shrink-0">
                        <img src={product.imageUrl} alt={product.name} className="object-contain max-h-10 rotate-[-5deg]" />
                      </div>
                      <span className="text-white font-bold">{product.name}</span>
                    </td>
                    <td className="p-5 text-gray-300 font-semibold">{product.category}</td>
                    <td className="p-5 text-white font-black">${product.price.toFixed(2)}</td>
                    <td className="p-5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                        product.stockQuantity === 0
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : product.stockQuantity <= 5
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-green-500/10 text-green-400 border border-green-500/20"
                      }`}>
                        {product.stockQuantity} in stock
                      </span>
                    </td>
                    <td className="p-5 text-right space-x-2">
                      <button
                        onClick={() => startEdit(product)}
                        className="bg-dark-800 hover:bg-dark-700 text-gray-300 p-2 rounded-lg border border-white/10 hover:text-white"
                        title="Edit Product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="bg-brand-pink/10 hover:bg-brand-pink text-brand-pink hover:text-white p-2 rounded-lg border border-brand-pink/10"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Add/Edit Form */}
      {activeTab === "form" && (
        <div className="glass-panel p-8 rounded-3xl border border-white/5 text-left max-w-3xl mx-auto space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="text-white font-bold text-xl font-heading">
              {editingId ? "EDIT SNEAKER INFO" : "ADD NEW SNEAKER"}
            </h3>
            {editingId && (
              <button
                onClick={handleCancelEdit}
                className="text-xs text-brand-pink hover:underline font-bold"
              >
                Cancel Edit Mode
              </button>
            )}
          </div>

          {feedbackMsg && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl text-sm font-semibold flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Sneaker Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Phenox Apex Run"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Category *</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                >
                  <option value="Running">Running</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Training">Training</option>
                </select>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 159.99"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Original Price */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Original Price ($) (Optional)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 180.00"
                  value={formOriginalPrice}
                  onChange={(e) => setFormOriginalPrice(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Stock Quantity */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Stock Level *</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 20"
                  value={formStock}
                  onChange={(e) => setFormStock(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                />
              </div>

              {/* Image Selection */}
              <div className="space-y-2">
                <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Product Image (Simulated Storage)</label>
                <select
                  value={formImagePath}
                  onChange={(e) => setFormImagePath(e.target.value)}
                  className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
                >
                  {imageOptions.map((opt) => (
                    <option key={opt.filename} value={opt.filename}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-gray-300 text-xs font-bold uppercase tracking-wider">Product Description</label>
              <textarea
                rows="4"
                placeholder="Write shoe technology, comfort properties, fit guidelines..."
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full bg-dark-850 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-3.5 px-8 rounded-xl text-sm transition-all"
              >
                {editingId ? "SAVE CHANGES" : "ADD PRODUCT TO STORE"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-dark-800 hover:bg-dark-750 text-gray-300 font-semibold py-3.5 px-8 rounded-xl text-sm border border-white/10"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Tab: View Orders */}
      {activeTab === "orders" && (
        <div className="space-y-6 text-left">
          {orders.length === 0 ? (
            <div className="glass-panel p-16 rounded-3xl text-center space-y-4">
              <span className="text-3xl">📦</span>
              <h3 className="text-white font-bold text-xl">No Customer Orders</h3>
              <p className="text-gray-400 text-sm">Simulated purchases placed by checkout will show up here.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.orderId} className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
                  
                  {/* Order Head */}
                  <div className="bg-dark-900/60 p-5 border-b border-white/5 flex flex-wrap justify-between items-center gap-4 text-sm">
                    <div className="flex items-center space-x-6">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-wider">Order ID</p>
                        <p className="text-white font-bold">#{order.orderId}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-wider">Customer Email</p>
                        <p className="text-brand-purple-light font-bold">{order.userEmail}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-wider">Date</p>
                        <p className="text-gray-300 font-semibold">{order.date}</p>
                      </div>
                    </div>

                    {/* Status selection update */}
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Update Status:</span>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}
                        className="bg-dark-800 border border-white/10 text-white rounded-xl py-1.5 px-3 text-xs font-bold cursor-pointer"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  {/* Order Body Details */}
                  <div className="p-6 divide-y divide-white/5 space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className={`flex items-center justify-between gap-4 ${idx > 0 ? "pt-4" : ""}`}>
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-dark-900 rounded-xl border border-white/5 flex items-center justify-center p-1.5 flex-shrink-0">
                            <img src={item.imageUrl} alt={item.name} className="object-contain max-h-10" />
                          </div>
                          <div>
                            <h5 className="text-white font-bold text-sm">{item.name}</h5>
                            <span className="text-xs text-gray-400">Size: {item.size} | Color: {item.color?.name} | Qty: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="text-white font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Address Summary */}
                  <div className="bg-dark-900/20 p-4 px-6 border-t border-white/5 text-xs text-gray-400 flex flex-col md:flex-row justify-between gap-2">
                    <p>Shipping Address: <strong>{order.shippingDetails?.fullName}</strong>, {order.shippingDetails?.address}, {order.shippingDetails?.city}, {order.shippingDetails?.zip}, {order.shippingDetails?.country}</p>
                    <p className="font-semibold text-gray-300">Total Price: <span className="text-brand-purple-light text-sm font-black font-heading">${order.total.toFixed(2)}</span></p>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Manage Inventory */}
      {activeTab === "inventory" && (
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 text-left">
          <div className="p-6 border-b border-white/5">
            <h3 className="text-white font-bold text-lg font-heading">INVENTORY LEVEL MANAGER</h3>
            <p className="text-xs text-gray-500 mt-1">Adjust and save sneaker stock levels directly below.</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-dark-900/60 border-b border-white/5 text-gray-400 font-bold uppercase tracking-wider text-xs">
                  <th className="p-5">Sneaker</th>
                  <th className="p-5">Current Stock</th>
                  <th className="p-5">New Stock Level</th>
                  <th className="p-5 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-dark-900/20 transition-colors">
                    <td className="p-5 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-dark-900 rounded-xl border border-white/5 flex items-center justify-center p-1 flex-shrink-0">
                        <img src={product.imageUrl} alt={product.name} className="object-contain max-h-10 rotate-[-5deg]" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold">{product.name}</h4>
                        <span className="text-xs text-gray-500 uppercase font-semibold">{product.category}</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        product.stockQuantity === 0
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : "bg-green-500/10 text-green-400 border border-green-500/20"
                      }`}>
                        {product.stockQuantity} units
                      </span>
                    </td>
                    <td className="p-5">
                      <input
                        type="number"
                        placeholder="e.g. 15"
                        value={tempStock[product.id] !== undefined ? tempStock[product.id] : ""}
                        onChange={(e) => handleStockChange(product.id, e.target.value)}
                        className="bg-dark-800 border border-white/10 rounded-xl py-1.5 px-3.5 text-sm focus:outline-none focus:border-brand-purple text-gray-200 w-24"
                      />
                    </td>
                    <td className="p-5 text-right">
                      <button
                        onClick={() => handleSaveStock(product)}
                        disabled={tempStock[product.id] === undefined || tempStock[product.id] === ""}
                        className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-1.5 px-4 rounded-xl text-xs transition-colors disabled:opacity-30 disabled:hover:bg-brand-purple"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
