
import React, { useState, useMemo } from 'react';
import { products } from '../data';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, Grid2X2, List } from 'lucide-react';

const ListingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p => p.category)))], []);
  
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="bg-slate-100 p-6 rounded-full mb-6">
          <Filter size={48} className="text-slate-300" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">No products found</h2>
        <p className="text-slate-500 max-w-xs">We couldn't find any items matching your criteria. Try adjusting your filters.</p>
        <button 
          onClick={() => setSelectedCategory('All')}
          className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Hero / Header */}
      <section className="mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
          Browse Our Collection
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
          Discover premium quality prints, bespoke stationery, and curated essentials for your home and professional workspace.
        </p>
      </section>

      {/* Filters & View Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-slate-200 pb-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 -my-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                selectedCategory === cat 
                ? 'bg-slate-900 text-white border-slate-900' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 self-end md:self-center">
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
            <button className="p-1.5 text-indigo-600 bg-indigo-50 rounded">
              <Grid2X2 size={18} />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-slate-600">
              <List size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <SlidersHorizontal size={16} />
            <span>Sort by: Featured</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 italic">No products currently available in this category.</p>
        </div>
      )}
    </div>
  );
};

export default ListingPage;
