import { useState } from "react";
import { Link } from "react-router-dom";
import { Send, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer className="bg-dark-950 border-t border-white/5 pt-16 pb-8 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand column */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2 rounded-lg text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
              </svg>
            </div>
            <span className="text-xl font-bold font-heading tracking-wider text-white">PHENOX SHOES</span>
          </Link>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            Step into the future of performance and street luxury. We engineer premium, high-fidelity sneakers inspired by raw energy and athletic precision.
          </p>
          <div className="flex space-x-4">
            {['twitter', 'instagram', 'facebook', 'youtube'].map((social) => (
              <a
                key={social}
                href={`https://${social}.com`}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center border border-white/5 hover:border-brand-purple text-gray-400 hover:text-white transition-all hover:-translate-y-1"
              >
                <i className={`fab fa-${social} text-sm`}></i>
                {/* Fallback characters for clean visual layout */}
                <span className="capitalize text-xs font-semibold">{social[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Links: Shop */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase font-heading">Shop</h4>
          <ul className="space-y-2.5 text-sm">
            {['Lifestyle', 'Running', 'Basketball', 'Training'].map((cat) => (
              <li key={cat}>
                <Link to={`/products?category=${cat}`} className="text-gray-400 hover:text-white transition-colors">
                  {cat} Sneakers
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="text-gray-400 hover:text-white transition-colors">
                All Collections
              </Link>
            </li>
          </ul>
        </div>

        {/* Links: Support */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase font-heading">Support</h4>
          <ul className="space-y-2.5 text-sm">
            {['Order Status', 'Shipping & Delivery', 'Returns & Exchanges', 'Store Locator', 'Contact Us'].map((support) => (
              <li key={support}>
                <a href="#support" className="text-gray-400 hover:text-white transition-colors">
                  {support}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase font-heading">Stay Updated</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Subscribe to receive exclusive drops, private sale access, and Phenox updates.
          </p>
          
          <form onSubmit={handleSubscribe} className="relative">
            {submitted ? (
              <div className="flex items-center space-x-2 text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2.5 rounded-lg text-sm transition-all animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">Subscribed Successfully!</span>
              </div>
            ) : (
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-dark-800 border border-white/10 rounded-l-lg py-2 px-4 text-sm focus:outline-none focus:border-brand-purple w-full text-gray-200"
                />
                <button
                  type="submit"
                  className="bg-brand-purple hover:bg-brand-purple-dark text-white px-4 rounded-r-lg flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            )}
          </form>
        </div>

      </div>

      {/* Copyright border */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Phenox Shoes Inc. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#privacy" className="hover:text-gray-300">Privacy Policy</a>
          <a href="#terms" className="hover:text-gray-300">Terms of Sale</a>
          <a href="#use" className="hover:text-gray-300">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
