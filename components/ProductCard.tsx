
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link 
      to={`/product/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
    >
      <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-slate-900 px-2 py-1 rounded-md shadow-sm">
            {product.category}
          </span>
        </div>
        <button className="absolute bottom-3 right-3 bg-white text-slate-900 p-2.5 rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-600 hover:text-white">
          <Plus size={20} />
        </button>
      </div>
      
      <div className="p-4 md:p-5 flex flex-col gap-1">
        <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 line-clamp-1">
          {product.shopName}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">In Stock</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
