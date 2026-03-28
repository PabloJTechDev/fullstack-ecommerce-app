'use client';

import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCLP } from '@/lib/utils';

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400 text-sm">Sin imagen</div>
        )}
      </div>
      <div className="p-4">
        {product.category && (
          <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full mb-2">
            {product.category}
          </span>
        )}
        <h3 className="font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
        <p className="text-green-600 font-bold text-lg mb-3">{formatCLP(product.price)}</p>
        <button
          onClick={() => addToCart({ _id: product._id, name: product.name, price: product.price, image: product.image, category: product.category })}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 font-medium transition-colors"
        >
          <ShoppingCart size={18} />
          Agregar
        </button>
      </div>
    </div>
  );
}
