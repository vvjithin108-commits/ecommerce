import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles, Award, ShieldCheck, Zap, Star } from "lucide-react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { products } = useContext(CartContext);
  const navigate = useNavigate();

  // Filter trending & best seller products (show max 4 on home)
  const trendingProducts = products.filter((p) => p.trending || p.featured).slice(0, 4);

  const categories = [
    {
      name: "Running",
      count: products.filter(p => p.category === "Running").length,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
      description: "Propulsive foam & breathability"
    },
    {
      name: "Basketball",
      count: products.filter(p => p.category === "Basketball").length,
      image: "https://images.unsplash.com/photo-1518002171953-a080ee81be41?auto=format&fit=crop&w=600&q=80",
      description: "Maximum support & traction"
    },
    {
      name: "Lifestyle",
      count: products.filter(p => p.category === "Lifestyle").length,
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80",
      description: "Everyday comfort & retro look"
    },
    {
      name: "Training",
      count: products.filter(p => p.category === "Training").length,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80",
      description: "Low-profile lifting stability"
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6 md:px-12 py-16">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-72 h-72 rounded-full bg-brand-purple/20 blur-3xl glow-purple-lg"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-80 h-80 rounded-full bg-brand-pink/15 blur-3xl"></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Texts */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-purple/10 border border-brand-purple/35 px-4.5 py-1.5 rounded-full text-brand-purple-light text-xs font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NEW COLLECTION DROPPED</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight uppercase font-heading">
              STEP INTO <br />
              <span className="text-gradient-purple">THE FUTURE</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-xl font-normal leading-relaxed">
              Explore Phenox Shoes. Engineered with raw energetic aesthetics, responsive carbon plates, and premium glassmorphic overlays. Experience next-generation comfort today.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-8 py-4 rounded-2xl flex items-center space-x-2.5 transition-all shadow-lg shadow-brand-purple/35 hover:-translate-y-1 active:translate-y-0"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#trending"
                className="bg-dark-800 hover:bg-dark-700 text-white font-bold px-8 py-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all hover:-translate-y-1 active:translate-y-0"
              >
                VIEW TRENDING
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 max-w-md">
              <div>
                <h4 className="text-white text-3xl font-black font-heading">12k+</h4>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-semibold">Pairs Sold</p>
              </div>
              <div>
                <h4 className="text-white text-3xl font-black font-heading">50+</h4>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-semibold">Sneakers</p>
              </div>
              <div>
                <h4 className="text-white text-3xl font-black font-heading">4.9★</h4>
                <p className="text-gray-500 text-xs tracking-wider uppercase font-semibold">Reviews</p>
              </div>
            </div>
          </div>

          {/* Right Floating Sneaker Image */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Pulsing ring backdrop */}
            <div className="absolute w-72 md:w-96 h-72 md:h-96 rounded-full border border-white/5 bg-white/[0.01] flex items-center justify-center animate-pulse">
              <div className="w-52 md:w-72 h-52 md:h-72 rounded-full border border-white/10 bg-white/[0.02]"></div>
            </div>
            
            <img
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80"
              alt="Phenox Sneaker Hero"
              className="object-contain w-full max-h-[380px] md:max-h-[480px] drop-shadow-[0_20px_50px_rgba(170,59,255,0.45)] select-none rotate-[-12deg] hover:rotate-[2deg] hover:scale-105 transition-all duration-700 ease-out animate-float"
            />
          </div>

        </div>
      </section>

      {/* 2. Core Features (Badges) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-3xl flex items-start space-x-5 text-left hover:border-brand-purple/30 transition-colors">
            <div className="bg-brand-purple/10 p-3.5 rounded-2xl text-brand-purple-light">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 font-heading">PREMIUM QUALITY</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Crafted with grade-A full leather, ballistic knits, and premium finishes.</p>
            </div>
          </div>
          <div className="glass-panel p-8 rounded-3xl flex items-start space-x-5 text-left hover:border-brand-purple/30 transition-colors">
            <div className="bg-brand-purple/10 p-3.5 rounded-2xl text-brand-purple-light">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 font-heading">DYNAMIC COMFORT</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Responsive foam technology that returns energy with every single step.</p>
            </div>
          </div>
          <div className="glass-panel p-8 rounded-3xl flex items-start space-x-5 text-left hover:border-brand-purple/30 transition-colors">
            <div className="bg-brand-purple/10 p-3.5 rounded-2xl text-brand-purple-light">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1 font-heading">SECURE SHOPPING</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Integrated Clerk secure profiles and mock orders for future database sync.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Showcase */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase font-heading">
            BROWSE BY <span className="text-gradient-purple">CATEGORY</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto text-sm md:text-base">
            Select a style optimized specifically for your dynamic daily operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/products?category=${cat.name}`)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-brand-purple/5 border border-white/5 transition-all duration-500"
            >
              {/* Cover Image */}
              <div className="absolute inset-0 bg-dark-950">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700"
                />
              </div>

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent"></div>

              {/* Text info */}
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <span className="text-brand-purple-light text-xs font-bold tracking-widest uppercase">
                  {cat.count} Products
                </span>
                <h3 className="text-white text-2xl font-black font-heading mt-1 uppercase">
                  {cat.name}
                </h3>
                <p className="text-gray-400 text-xs mt-1 leading-snug group-hover:text-gray-200 transition-colors">
                  {cat.description}
                </p>
              </div>

              {/* Top border hover line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-brand-purple scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured / Trending Products */}
      <section id="trending" className="max-w-7xl mx-auto px-6 md:px-12 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left space-y-3">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase font-heading">
              TRENDING <span className="text-gradient-purple">SNEAKERS</span>
            </h2>
            <p className="text-gray-400 max-w-md text-sm md:text-base">
              The absolute best-selling sneakers loved by athletes and sneakerheads worldwide.
            </p>
          </div>
          <Link
            to="/products"
            className="flex items-center space-x-2 text-brand-purple-light hover:text-white font-bold text-sm tracking-wider mt-4 md:mt-0 transition-colors group"
          >
            <span>VIEW ALL SNEAKERS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Spotlight Technology Showcase */}
      <section className="relative px-6 md:px-12 py-20 bg-dark-900/40 border-y border-white/5 overflow-hidden">
        {/* Glow */}
        <div className="absolute right-10 bottom-10 w-96 h-96 rounded-full bg-brand-purple/10 blur-3xl glow-purple"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-brand-purple-light text-xs font-black tracking-widest uppercase">
              PHENOX INNOVATION LAYER
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase font-heading leading-tight">
              BUILT FOR EXPLOSIVE <br />
              <span className="text-gradient-purple">PERFORMANCE</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-base">
              Every Phenox shoe incorporates state-of-the-art materials optimized for energy return. Our multi-density sole layouts cushion impacts while propelling you forward.
            </p>
            
            {/* Tech details */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3.5">
                <div className="w-5 h-5 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple-light mt-1 font-bold text-xs">✓</div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase">CushionMax Responsive Midsole</h4>
                  <p className="text-gray-400 text-xs mt-0.5">Dual-density nitrogen-infused foam offering up to 85% kinetic energy return.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="w-5 h-5 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple-light mt-1 font-bold text-xs">✓</div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase">FlexGrip Traction Tread</h4>
                  <p className="text-gray-400 text-xs mt-0.5">Biometric rubber patterns ensuring maximum surface friction on wet or dry floors.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="w-5 h-5 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple-light mt-1 font-bold text-xs">✓</div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase">AeroWoven Micro-Mesh Upper</h4>
                  <p className="text-gray-400 text-xs mt-0.5">High-tensile knitted fibers providing structured breathability and a custom sock-like lock.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/products/2"
                className="inline-flex bg-white hover:bg-gray-100 text-dark-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-all"
              >
                DISCOVER SNEAKER DESIGN
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute inset-0 bg-brand-purple/5 rounded-3xl blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
              alt="Phenox Technical Details"
              className="object-contain max-h-[350px] md:max-h-[450px] drop-shadow-[0_25px_40px_rgba(255,107,53,0.3)] select-none hover:-scale-x-100 transition-all duration-700 ease-in-out cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase font-heading">
            WHAT SNEAKERHEADS <span className="text-gradient-purple">SAY</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto text-sm md:text-base">
            Verified purchase reviews from athletes, runners, and premium shoe collectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Marcus Miller",
              role: "Marathon Runner",
              quote: "The Phenox Nebula Run completely changed my distance routine. The response is unreal, and they look stunning even after 200 miles.",
              rating: 5,
              shoe: "Nebula Run"
            },
            {
              name: "Sophia Carter",
              role: "Fashion Designer",
              quote: "I love the glassmorphism theme of the brand, but the shoes are the real deal. The Retro Aura is the perfect mix of 90s aesthetic and modern comfort.",
              rating: 5,
              shoe: "Retro Aura"
            },
            {
              name: "Derrick Vance",
              role: "Semi-Pro Athlete",
              quote: "Stealth Court has unparalleled traction. Perfect ankle lockdown for quick cuts on the hardwood court. Phenox is dominating.",
              rating: 5,
              shoe: "Stealth Court"
            }
          ].map((t, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-3xl text-left space-y-4 relative flex flex-col justify-between hover:border-brand-purple/20 transition-all duration-300">
              <div className="flex text-brand-gold space-x-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed italic">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-4">
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs font-medium">{t.role}</p>
                </div>
                <span className="text-[10px] bg-dark-800 text-brand-purple-light font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Verified: {t.shoe}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Newsletter Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative rounded-3xl overflow-hidden glass-panel glow-purple p-8 md:p-16 text-center border border-white/10">
          {/* Backdrop Blur Mesh */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/15 to-transparent z-0"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-black text-white font-heading uppercase tracking-tight">
              JOIN THE PHENOX CLUB
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Unlock 15% off your first purchase, get early notifications on sneaker drops, and access member-only collections.
            </p>
            
            <div className="pt-2 flex justify-center">
              <Link
                to="/products"
                className="bg-white hover:bg-gray-100 text-dark-950 font-bold px-8 py-4 rounded-2xl flex items-center space-x-2 transition-all shadow-lg active:scale-95"
              >
                <span>EXPLORE THE STORE</span>
                <ArrowRight className="w-5 h-5 text-dark-950" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
