import { SignUp } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-dark-950 flex flex-col lg:flex-row relative overflow-hidden">
      
      {/* Background Glow Spots */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-purple/15 blur-3xl glow-purple z-0"></div>
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-brand-pink/10 blur-3xl z-0"></div>

      {/* Left Column: Sneaker Banner & Slogan (60%) */}
      <div className="hidden lg:flex lg:w-3/5 bg-gradient-to-tr from-dark-900 via-dark-950/40 to-brand-purple/10 flex-col justify-between p-16 relative border-r border-white/5 overflow-hidden z-10">
        
        {/* Top Header Logo */}
        <Link to="/" className="flex items-center space-x-2.5 self-start group">
          <div className="bg-gradient-to-tr from-brand-purple to-brand-pink p-2 rounded-lg text-white group-hover:rotate-3 transition-transform duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            </svg>
          </div>
          <span className="text-2xl font-black font-heading tracking-widest text-white">PHENOX</span>
        </Link>

        {/* Sneaker Graphic Container */}
        <div className="relative flex items-center justify-center py-12">
          {/* Glowing back circles */}
          <div className="absolute w-80 h-80 rounded-full border border-white/5 bg-white/[0.01] animate-pulse"></div>
          
          <img
            src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
            alt="Phenox Premium Sneaker Auth Banner"
            className="object-contain max-h-[360px] drop-shadow-[0_30px_60px_rgba(192,132,252,0.35)] select-none rotate-[-12deg] animate-float z-10"
          />
        </div>

        {/* Slogan details */}
        <div className="text-left space-y-4 max-w-xl">
          <div className="inline-flex items-center space-x-2 bg-brand-purple/20 border border-brand-purple/35 px-4 py-1.5 rounded-full text-brand-purple-light text-[10px] font-black tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Athletic Precision Meets Street Luxury</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-heading uppercase leading-tight tracking-tight">
            JOIN THE PHENOX <span className="text-gradient-purple font-black">MEMBERSHIP</span> CLUB
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Create an account or sign in to save your custom shoe layouts, view order summaries, manage wishlists, and unlock early Drops access.
          </p>
        </div>

      </div>

      {/* Right Column: Clerk Sign Up Form (40%) */}
      <div className="w-full lg:w-2/5 flex items-center justify-center p-8 sm:p-12 relative z-10">
        <div className="w-full max-w-md bg-dark-900/60 backdrop-blur-md p-2 rounded-3xl border border-white/5 shadow-2xl flex items-center justify-center">
          <SignUp
            path="/sign-up"
            routing="path"
            signInUrl="/sign-in"
            appearance={{
              variables: {
                colorPrimary: '#aa3bff',
                colorBackground: '#0b0b0f',
                colorText: '#ffffff',
                colorTextSecondary: '#9ca3af',
                colorInputBackground: '#12121a',
                colorInputText: '#ffffff',
                colorBorder: '#2c2c3e',
              },
              elements: {
                card: 'bg-transparent shadow-none border-none p-4',
                headerTitle: 'text-2xl font-black text-white font-heading uppercase tracking-wide',
                headerSubtitle: 'text-gray-400 text-sm font-medium',
                socialButtonsBlockButton: 'bg-dark-800 border border-white/10 text-white hover:bg-dark-700 hover:border-white/20 transition-all py-2.5 rounded-xl font-semibold',
                socialButtonsBlockButtonText: 'text-white text-xs',
                dividerLine: 'bg-white/5',
                dividerText: 'text-gray-500 font-semibold text-xs',
                formFieldLabel: 'text-gray-300 font-semibold text-xs uppercase tracking-wider',
                formFieldInput: 'bg-dark-800 border border-white/10 text-white rounded-xl py-2.5 px-4 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all text-sm',
                formButtonPrimary: 'bg-brand-purple hover:bg-brand-purple-dark text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-brand-purple/20 text-sm tracking-wider uppercase',
                footerActionText: 'text-gray-400 text-sm font-medium',
                footerActionLink: 'text-brand-purple-light hover:text-brand-purple-dark transition-colors font-bold text-sm',
                identityPreviewText: 'text-white',
                identityPreviewEditButtonIcon: 'text-brand-purple',
                formFieldInputShowPasswordButton: 'text-gray-400 hover:text-white',
              }
            }}
          />
        </div>
      </div>

    </div>
  );
}