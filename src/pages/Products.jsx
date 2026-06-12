import { useState, useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, Trash2, ArrowUpDown } from "lucide-react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { products } = useContext(CartContext);
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [priceRange, setPriceRange] = useState(250);
  const [minRating, setMinRating] = useState(0);

  // Sync Search Query from URL Search Params (e.g. from Navbar search)
  useEffect(() => {
    const query = searchParams.get("search");
    if (query) {
      setSearchQuery(query);
    } else {
      setSearchQuery("");
    }

    const cat = searchParams.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Categories list
  const categories = ["All", "Running", "Basketball", "Lifestyle", "Training"];

  // Filter and Sort Logic
  const filteredProducts = products
    .filter((product) => {
      // Search check
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category check
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      
      // Price check
      const matchesPrice = product.price <= priceRange;

      // Rating check
      const matchesRating = product.rating >= minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      }
      if (sortBy === "price-high") {
        return b.price - a.price;
      }
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      // default: Featured/id
      return b.featured - a.featured;
    });

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("featured");
    setPriceRange(250);
    setMinRating(0);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Title Banner */}
      <div className="text-left border-b border-white/5 pb-6">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase font-heading">
          PHENOMENAL <span className="text-gradient-purple font-black">COLLECTION</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Browse premium sneakers engineered for high-performance and luxury street aesthetics.
        </p>
      </div>

      {/* Top Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-dark-900/60 p-4 rounded-2xl border border-white/5">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search sneakers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-dark-800 border border-white/10 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-brand-purple text-gray-200"
          />
          <Search className="absolute right-3 top-2.5 text-gray-500 w-4 h-4" />
        </div>

        {/* Action controls */}
        <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3">
          
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="md:hidden flex items-center space-x-2 bg-dark-800 border border-white/10 px-4 py-2 rounded-xl text-sm font-semibold text-gray-300 hover:text-white"
          >
            <SlidersHorizontal className="w-4.5 h-4.5" />
            <span>Filters</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="flex items-center space-x-2 bg-dark-800 border border-white/10 px-3 py-1.5 rounded-xl text-sm text-gray-300">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none outline-none text-gray-200 cursor-pointer pr-4"
            >
              <option value="featured" className="bg-dark-900 text-gray-100">Featured</option>
              <option value="price-low" className="bg-dark-900 text-gray-100">Price: Low to High</option>
              <option value="price-high" className="bg-dark-900 text-gray-100">Price: High to Low</option>
              <option value="rating" className="bg-dark-900 text-gray-100">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Filters (Desktop 3cols) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6 bg-dark-900/40 p-6 rounded-3xl border border-white/5 text-left">
          
          {/* Filter Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="text-white font-bold text-lg font-heading tracking-wide">FILTERS</h3>
            <button
              onClick={handleClearFilters}
              className="text-xs text-brand-pink font-semibold hover:underline flex items-center space-x-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest font-heading mb-2">Category</h4>
            <div className="flex flex-col space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${
                    selectedCategory === cat
                      ? "bg-brand-purple/15 text-brand-purple-light font-bold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest font-heading mb-1 text-white">
              <span>Max Price</span>
              <span className="text-brand-purple-light">${priceRange}</span>
            </div>
            <input
              type="range"
              min="50"
              max="250"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brand-purple bg-dark-800"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-semibold">
              <span>$50</span>
              <span>$250</span>
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest font-heading mb-2">Min Customer Rating</h4>
            <div className="flex flex-col space-y-2">
              {[4.8, 4.7, 4.5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                  className={`text-left text-sm py-1 px-2.5 rounded-lg transition-colors flex items-center justify-between ${
                    minRating === rating
                      ? "bg-brand-purple/10 text-brand-purple-light font-bold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span>{rating}★ & Above</span>
                  {minRating === rating && <span className="text-xs">✓</span>}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* Product Grid (9cols) */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="glass-panel p-16 rounded-3xl text-center space-y-4">
              <span className="text-4xl">👟</span>
              <h3 className="text-white font-bold text-2xl">No Sneakers Found</h3>
              <p className="text-gray-400 text-sm max-w-sm mx-auto">
                We couldn't find any shoes matching your search filters. Try adjusting your parameters.
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-6 py-2.5 rounded-xl text-sm"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mobile Drawer Slide-in filters */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end md:hidden">
          <div className="w-80 bg-dark-900 h-full p-6 space-y-6 overflow-y-auto text-left shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h3 className="text-white font-bold text-lg font-heading">FILTERS</h3>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h4 className="text-white font-bold text-xs uppercase tracking-widest font-heading mb-2">Category</h4>
                <div className="flex flex-col space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left text-sm py-2 px-3 rounded-lg transition-colors ${
                        selectedCategory === cat
                          ? "bg-brand-purple/15 text-brand-purple-light font-bold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest font-heading mb-1 text-white">
                  <span>Max Price</span>
                  <span className="text-brand-purple-light">${priceRange}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="250"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-brand-purple bg-dark-800"
                />
              </div>

              {/* Rating */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-white font-bold text-xs uppercase tracking-widest font-heading mb-2">Min Customer Rating</h4>
                <div className="flex flex-col space-y-1">
                  {[4.8, 4.7, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                      className={`text-left text-sm py-2 px-2.5 rounded-lg transition-colors flex items-center justify-between ${
                        minRating === rating
                          ? "bg-brand-purple/10 text-brand-purple-light font-bold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <span>{rating}★ & Above</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom buttons */}
            <div className="flex gap-4 border-t border-white/5 pt-4">
              <button
                onClick={handleClearFilters}
                className="w-1/2 bg-dark-800 border border-white/10 hover:bg-dark-700 text-white font-semibold py-2.5 rounded-xl text-xs text-center"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowFiltersMobile(false)}
                className="w-1/2 bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-2.5 rounded-xl text-xs text-center"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
