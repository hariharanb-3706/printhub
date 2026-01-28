
import React from 'react';
import { ShoppingBag, Search, Menu, Printer, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <Printer size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">PrintHub</span>
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors">
              <Search className="md:hidden" size={22} />
            </button>
            <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors relative">
              <ShoppingBag size={22} />
              <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
            </button>
            <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors hidden sm:block">
              <User size={22} />
            </button>
            <button className="p-2 text-slate-600 md:hidden">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <Printer size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">PrintHub</span>
            </div>
            <p className="text-sm leading-relaxed">
              Your one-stop destination for premium printing services, bespoke stationery, and daily office essentials. Quality you can feel.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Digital Printing</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Wide Format Prints</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Bespoke Stationery</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Corporate Gifting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Order Tracking</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Delivery Info</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Get updates on new products and exclusive offers.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-indigo-500" />
              <button className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-indigo-700 transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 PrintHub Printing Co. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
