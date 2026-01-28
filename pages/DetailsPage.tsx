
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data';
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  ShieldCheck, 
  Truck, 
  Heart, 
  Share2, 
  ShoppingCart, 
  MessageCircle,
  Sparkles,
  Info
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const DetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const product = products.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      generateAiInsight(product.name);
    }
  }, [id, product]);

  const generateAiInsight = async (name: string) => {
    if (!process.env.API_KEY) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a short, 2-sentence expert tip on how to use or maintain ${name} for best results in a professional environment.`,
      });
      setAiInsight(response.text || "Perfect for professional presentations.");
    } catch (e) {
      console.error(e);
      setAiInsight("A professional choice for your daily office needs.");
    } finally {
      setIsAiLoading(false);
    }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-indigo-600 font-semibold hover:underline"
        >
          Return to home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      {/* Breadcrumbs / Back button */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8 group"
      >
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        <span className="text-sm font-semibold uppercase tracking-wider">Back to Products</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Left Column: Image */}
        <div className="space-y-6">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 shadow-2xl shadow-slate-200">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="grid grid-cols-4 gap-4">
             {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl bg-slate-100 overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all">
                  <img src={`https://picsum.photos/seed/${product.id + i}/200/200`} alt="thumb" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                </div>
             ))}
          </div>
        </div>

        {/* Right Column: Info */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              {product.category}
            </span>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all">
                <Heart size={20} />
              </button>
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all">
                <Share2 size={20} />
              </button>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-black text-indigo-600">${product.price.toFixed(2)}</span>
            <span className="text-slate-400 line-through text-lg font-medium">${(product.price * 1.2).toFixed(2)}</span>
          </div>

          <div className="space-y-6 mb-10">
            <p className="text-slate-600 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="bg-white p-2 rounded-lg text-indigo-600 shadow-sm">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-tight">Available at</p>
                <p className="text-sm font-bold text-slate-900">{product.shopName}</p>
              </div>
            </div>

            {/* AI Advisor Box */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-5 rounded-2xl shadow-xl shadow-indigo-200 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-3 opacity-20">
                 <Sparkles size={48} />
               </div>
               <h4 className="flex items-center gap-2 font-bold mb-2 text-sm">
                 <Sparkles size={16} />
                 Expert PrintHub Insight
               </h4>
               {isAiLoading ? (
                 <div className="flex gap-1 items-center h-10">
                   <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                   <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                 </div>
               ) : (
                 <p className="text-sm text-indigo-50 leading-snug">
                   {aiInsight || "Standard high-quality product suitable for all professional environments."}
                 </p>
               )}
            </div>
          </div>

          {/* Specifications Grid */}
          <div className="mb-10">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Info size={16} className="text-indigo-600" />
              Specifications
            </h4>
            <div className="grid grid-cols-2 gap-y-6 gap-x-8">
              {product.specifications.map((spec, i) => (
                <div key={i} className="border-b border-slate-100 pb-2">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{spec.label}</p>
                  <p className="text-sm font-semibold text-slate-800">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-auto space-y-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors font-bold"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors font-bold"
                >
                  +
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-400 italic">Total: ${(product.price * quantity).toFixed(2)}</p>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-indigo-600 text-white h-14 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-200 active:scale-95">
                <ShoppingCart size={22} />
                Add to Cart
              </button>
              <button className="w-14 h-14 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-2xl flex items-center justify-center hover:bg-emerald-100 transition-colors shadow-sm">
                <MessageCircle size={24} />
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 mt-12 py-8 border-t border-slate-100">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="text-indigo-600"><Truck size={20} /></div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="text-indigo-600"><ShieldCheck size={20} /></div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Secure Pay</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="text-indigo-600"><Package size={20} /></div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">Eco Friendly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <section className="mt-32">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">You May Also Like</h2>
          <Link to="/" className="text-indigo-600 font-bold text-sm hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <div key={p.id} className="group cursor-pointer" onClick={() => navigate(`/product/${p.id}`)}>
               <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                 <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
               </div>
               <h5 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{p.name}</h5>
               <p className="text-sm font-medium text-slate-400">${p.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DetailsPage;
