import { useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";
import { ShoppingBag, Heart, Menu, X, SlidersHorizontal, Search, User } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cart, wishlist } = useContext(CartContext);
  const navigate = useNavigate();
  const { user } = useUser();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Simple mock check for admin. In reality, you could use user.publicMetadata or role.
  // We will display the Admin link for all logged-in users or mock it for demo.
  const isAdmin = user ? true : false; 

  const activeStyle = ({ isActive }) =>
    isActive
      ? "text-brand-purple-light font-semibold border-b-2 border-brand-purple pb-1"
      : "text-gray-300 hover:text-white transition-colors duration-300 pb-1";

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 py-4 px-6 md:px-12 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2 rounded-lg group-hover:rotate-6 transition-transform duration-300 shadow-lg shadow-brand-purple/20">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"
              />
            </svg>
          </div>
          <span className="text-2xl font-black font-heading tracking-wider text-white group-hover:text-brand-purple-light transition-colors">
            PHENOX
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={activeStyle}>
            Home
          </NavLink>
          <NavLink to="/products" className={activeStyle}>
            Products
          </NavLink>
          <SignedIn>
            <NavLink to="/dashboard" className={activeStyle}>
              Dashboard
            </NavLink>
            <NavLink to="/admin" className={activeStyle}>
              Admin Panel
            </NavLink>
          </SignedIn>
        </div>

        {/* Search & Actions */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search sneakers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-dark-800 border border-white/10 rounded-full py-1.5 pl-4 pr-10 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple w-48 lg:w-64 transition-all text-gray-200"
            />
            <button type="submit" className="absolute right-3 top-2 text-gray-400 hover:text-white">
              <Search className="w-4.5 h-4.5" />
            </button>
          </form>

          {/* Wishlist */}
          <Link to="/wishlist" className="relative p-1 text-gray-300 hover:text-brand-purple-light transition-colors">
            <Heart className="w-6 h-6" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative p-1 text-gray-300 hover:text-brand-purple-light transition-colors">
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-purple text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-md shadow-brand-purple/40">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Authentication Button */}
          <div>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            <SignedOut>
              <Link
                to="/sign-in"
                className="bg-white hover:bg-gray-100 text-dark-900 px-5 py-1.5 rounded-full font-semibold text-sm transition-all shadow-md hover:scale-105"
              >
                Login
              </Link>
            </SignedOut>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center space-x-4 md:hidden">
          <Link to="/wishlist" className="relative p-1 text-gray-300 hover:text-brand-purple-light transition-colors">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-1 text-gray-300 hover:text-brand-purple-light transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-purple text-white text-[10px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[73px] z-40 bg-dark-950/95 backdrop-blur-xl flex flex-col p-6 space-y-6 border-t border-white/5 animate-fadeIn">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search sneakers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-dark-800 border border-white/10 rounded-full py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple w-full text-gray-200"
            />
            <button type="submit" className="absolute right-3 top-3.5 text-gray-400 hover:text-white">
              <Search className="w-4.5 h-4.5" />
            </button>
          </form>

          {/* Links */}
          <div className="flex flex-col space-y-4 text-lg">
            <Link to="/" className="text-gray-300 hover:text-white py-2 border-b border-white/5" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/products" className="text-gray-300 hover:text-white py-2 border-b border-white/5" onClick={() => setIsOpen(false)}>
              Products
            </Link>
            <SignedIn>
              <Link to="/dashboard" className="text-gray-300 hover:text-white py-2 border-b border-white/5" onClick={() => setIsOpen(false)}>
                Dashboard
              </Link>
              <Link to="/admin" className="text-gray-300 hover:text-white py-2 border-b border-white/5" onClick={() => setIsOpen(false)}>
                Admin Panel
              </Link>
            </SignedIn>
          </div>

          {/* User Section */}
          <div className="pt-4 flex items-center justify-between">
            <SignedIn>
              <div className="flex items-center space-x-3">
                <UserButton afterSignOutUrl="/" />
                <span className="text-gray-200 text-sm font-medium">{user?.fullName || "My Account"}</span>
              </div>
            </SignedIn>
            <SignedOut>
              <Link
                to="/sign-in"
                className="bg-brand-purple text-white w-full text-center py-2.5 rounded-full font-semibold text-sm transition-all shadow-md shadow-brand-purple/20"
                onClick={() => setIsOpen(false)}
              >
                Login / Sign Up
              </Link>
            </SignedOut>
          </div>
        </div>
      )}
    </nav>
  );
}
