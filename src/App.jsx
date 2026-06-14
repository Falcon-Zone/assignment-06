import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

[
  {
    "id": 1,
    "name": "Resume Spark Pro",
    "description": "Craft a standout, ATS-friendly resume in minutes with premium, modern templates.",
    "price": 29,
    "period": "one-time",
    "tag": "Best Seller",
    "tagType": "best-seller",
    "features": ["100+ Premium Templates", "ATS Optimization Scanner", "Unlimited PDF Exports"],
    "icon": "📄"
  },
  {
    "id": 2,
    "name": "DevGrowth Monthly",
    "description": "Continuous access to micro-courses, code challenges, and expert developer community.",
    "price": 15,
    "period": "monthly",
    "tag": "Popular",
    "tagType": "popular",
    "features": ["Weekly Coding Challenges", "Private Discord Access", "Member-Only Webinars"],
    "icon": "💻"
  },
  {
    "id": 3,
    "name": "SaaS Starter Kit",
    "description": "Production-ready Next.js boilerplate featuring integrated Auth, Stripe, and Prisma.",
    "price": 149,
    "period": "one-time",
    "tag": "New",
    "tagType": "new",
    "features": ["Next.js 14 Clean Architecture", "Stripe Checkout Setup", "Comprehensive Documentation"],
    "icon": "🚀"
  },
  {
    "id": 4,
    "name": "DesignSystem Enterprise",
    "description": "An exhaustive Figma UI library crafted specifically for rapid dashboard styling.",
    "price": 399,
    "period": "yearly",
    "tag": "Top Rated",
    "tagType": "popular",
    "features": ["5,000+ Component Variants", "Strict WCAG Accessibility", "Lifetime Library Updates"],
    "icon": "🎨"
  },
  {
    "id": 5,
    "name": "SEO Radar Bot",
    "description": "Automated, non-stop monitoring for keyword fluctuations and technical site issues.",
    "price": 49,
    "period": "monthly",
    "tag": "Trending",
    "tagType": "new",
    "features": ["Real-time Rank Tracking", "Weekly Auditing Reports", "Instant Slack Notifications"],
    "icon": "🔍"
  },
  {
    "id": 6,
    "name": "Iconography Ultimate",
    "description": "A massive collection of pixel-perfect vector icons built for scalable UI design.",
    "price": 19,
    "period": "one-time",
    "tag": "Budget Pick",
    "tagType": "best-seller",
    "features": ["2,500+ Vector SVGs", "Figma & Sketch Formats", "Commercial Use License"],
    "icon": "✨"
  }
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'cart'

  // Fetching the semantic JSON data
  useEffect(() => {
    fetch('./products.json')
      .then((res) => res.稳定 || res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  // Cart actions
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    toast.success(`${product.name} added to cart!`, { position: "top-right" });
  };

  const removeFromCart = (index, name) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
    toast.warn(`${name} removed from cart.`, { position: "top-right" });
  };

  const handleCheckout = () => {
    setCart([]);
    toast.info("Successfully checked out! Your cart is now clear.", { position: "top-right" });
  };

  // Calculate cart subtotal
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between">
      {/* --- NAVBAR --- */}
      <nav className="navbar bg-white border-b border-slate-200 sticky top-0 z-50 px-6 md:px-12">
        <div className="flex-1">
          <a className="text-xl font-bold tracking-tight text-slate-950 cursor-pointer">SaaS<span className="text-indigo-600">Forge</span></a>
        </div>
        <div className="flex-none gap-4">
          <button 
            onClick={() => setActiveTab('cart')} 
            className="btn btn-ghost btn-circle relative"
            aria-label="View Cart"
          >
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cart.length > 0 && (
                <span className="badge badge-sm badge-primary indicator-item bg-indigo-600 border-none text-white font-semibold">
                  {cart.length}
                </span>
              )}
            </div>
          </button>
        </div>
      </nav>

      {/* --- BANNER --- */}
      <header className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white py-16 px-6 md:px-12 text-center md:text-left">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Production-Ready Assets for Fast-Moving Teams
            </h1>
            <p className="mt-4 text-slate-300 text-lg">
              Skip the boilerplate. Access industry-vetted UI kits, automation scripts, and templates explicitly designed to scale your business operations.
            </p>
            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
              <button onClick={() => setActiveTab('products')} className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none px-6">Explore Products</button>
              <button className="btn btn-outline text-white hover:bg-white hover:text-slate-950 border-slate-400">Documentation</button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-72 h-72 md:w-96 md:h-96 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 flex items-center justify-center p-6 backdrop-blur-sm">
              <span className="text-9xl">🛠️</span>
            </div>
          </div>
        </div>
      </header>

      {/* --- STATS SECTION --- */}
      <section className="bg-white py-10 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-indigo-600">12,000+</div>
            <div className="text-sm text-slate-500 mt-1">Active Developers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">99.9%</div>
            <div className="text-sm text-slate-500 mt-1">Uptime Reliability</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">25+</div>
            <div className="text-sm text-slate-500 mt-1">Countries Supported</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">$4.2M</div>
            <div className="text-sm text-slate-500 mt-1">Gas Saved in Dev Hours</div>
          </div>
        </div>
      </section>

      {/* --- MAIN INTERACTIVE SECTION & TOGGLING --- */}
      <main className="max-w-6xl w-full mx-auto px-6 py-12 flex-grow">
        {/* Toggle Controls */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-200 p-1.5 rounded-xl inline-flex gap-2">
            <button 
              onClick={() => setActiveTab('products')}
              className={`px-6 py-2.5 font-medium text-sm rounded-lg transition-all ${activeTab === 'products' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Products
            </button>
            <button 
              onClick={() => setActiveTab('cart')}
              className={`px-6 py-2.5 font-medium text-sm rounded-lg transition-all flex items-center gap-2 ${activeTab === 'cart' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Cart 
              {cart.length > 0 && <span className="bg-slate-900 text-white text-xs px-2 py-0.5 rounded-full">{cart.length}</span>}
            </button>
          </div>
        </div>

        {/* Dynamic Display Rendering */}
        {activeTab === 'products' ? (
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 mb-8 text-center md:text-left">Available Digital Products</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => {
                const isInCart = cart.some(item => item.id === product.id);
                return (
                  <div key={product.id} className="card bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden hover:border-slate-300 transition-all flex flex-col justify-between">
                    <div className="p-6">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-4xl p-2 bg-slate-50 rounded-xl border border-slate-100">{product.icon}</span>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                          product.tagType === 'best-seller' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          product.tagType === 'popular' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                          'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {product.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mt-4">{product.name}</h3>
                      <p className="text-sm text-slate-500 mt-2 min-h-[40px]">{product.description}</p>
                      
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Included Features</p>
                        <ul className="space-y-2">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                              <span className="text-emerald-500 font-bold">✓</span> {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-6 pt-0 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-2xl font-extrabold text-slate-950">${product.price}</span>
                        <span className="text-xs text-slate-400 block -mt-1">/ {product.period}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(product)}
                        className={`btn btn-sm px-4 rounded-lg border-none ${isInCart ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
                      >
                        {isInCart ? '✓ Added to Cart' : 'Buy Now'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950 mb-6">Your Selected Workspace Assets</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <span className="text-5xl block mb-4">🛒</span>
                <p className="text-slate-500 font-medium">Your marketplace selection is empty.</p>
                <button onClick={() => setActiveTab('products')} className="btn btn-sm btn-outline mt-4 text-indigo-600 border-indigo-200 hover:bg-indigo-50">Browse Assets</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-2">
                  {cart.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl p-2 bg-slate-50 rounded-lg border border-slate-100">{item.icon}</span>
                        <div>
                          <h4 className="font-semibold text-slate-900 text-sm md:text-base">{item.name}</h4>
                          <span className="text-xs text-slate-400 capitalize">{item.period} access</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-slate-950">${item.price}</span>
                        <button 
                          onClick={() => removeFromCart(index, item.name)} 
                          className="text-xs text-rose-500 hover:text-rose-700 hover:underline font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-slate-200 mt-6 space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-semibold text-slate-600">Subtotal:</span>
                    <span className="text-2xl font-black text-slate-950">${cartTotal}</span>
                  </div>
                  <button 
                    onClick={handleCheckout} 
                    className="btn w-full bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-xl py-3"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* --- STEPS SECTION --- */}
      <section className="bg-white py-16 border-t border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 mb-12">How It Works</h2>
          <ul className="steps steps-vertical md:steps-horizontal w-full">
            <li className="step step-primary font-medium">Select Workspace Utilities</li>
            <li className="step step-primary font-medium">Verify Cart Selections</li>
            <li className="step step-primary font-medium">Instant Digital Asset Access</li>
          </ul>
        </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 mb-4">Transparent Scaling Options</h2>
          <p className="text-slate-500 max-w-md mx-auto mb-10">Choose structural setups built for individuals, freelancers, and growing dev agencies.</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-left shadow-sm">
              <h3 className="font-bold text-lg text-slate-900">Developer License</h3>
              <p className="text-sm text-slate-400 mt-1">Ideal for individual freelancers.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-950">$49</span>
                <span className="text-sm text-slate-400">/mo</span>
              </div>
              <button className="btn btn-sm btn-outline w-full text-indigo-600 border-indigo-200 hover:bg-indigo-50">Select Plan</button>
            </div>
            <div className="bg-white p-8 rounded-2xl border-2 border-indigo-600 text-left shadow-md relative">
              <span className="absolute -top-3 right-4 bg-indigo-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">Recommended</span>
              <h3 className="font-bold text-lg text-slate-900">Agency Bundle</h3>
              <p className="text-sm text-slate-400 mt-1">For production teams scaling quickly.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-950">$129</span>
                <span className="text-sm text-slate-400">/mo</span>
              </div>
              <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none w-full">Select Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer p-10 bg-slate-950 text-slate-400 border-t border-slate-900 px-6 md:px-12">
        aside
        <div>
          <span className="text-xl font-bold text-white tracking-tight">SaaS<span className="text-indigo-500">Forge</span></span>
          <p className="mt-2 text-sm">Providing modular design frameworks and automation tools since 2024.</p>
        </div> 
        <div>
          <span className="footer-title text-white uppercase opacity-100 tracking-wider text-xs">Products</span> 
          <a className="link link-hover hover:text-white">UI Components</a> 
          <a className="link link-hover hover:text-white">Next.js Starters</a> 
          <a className="link link-hover hover:text-white">Automation Bundles</a>
        </div> 
        <div>
          <span className="footer-title text-white uppercase opacity-100 tracking-wider text-xs">Legal</span> 
          <a className="link link-hover hover:text-white">Terms of Deployment</a> 
          <a className="link link-hover hover:text-white">Privacy Policy</a> 
          <a className="link link-hover hover:text-white">EULA License</a>
        </div>
      </footer>

      {/* React-Toastify Global Container */}
      <ToastContainer autoClose={2500} hideProgressBar={false} closeOnClick pauseOnHover />
    </div>
  );
}