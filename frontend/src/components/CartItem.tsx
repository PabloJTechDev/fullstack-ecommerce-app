'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCLP } from '@/lib/utils';

interface CartItemProps {
  item: {
    product: {
      _id: string;
      name: string;
      price: number;
      image?: string;
    };
    quantity: number;
  };
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
      <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-400 text-xs">Sin imagen</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-green-600 font-medium">{formatCLP(product.price)}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(product._id, quantity - 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center font-medium">{quantity}</span>
        <button
          onClick={() => updateQuantity(product._id, quantity + 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          <Plus size={14} />
        </button>
      </div>
      <div className="text-right min-w-[100px]">
        <p className="font-bold text-gray-800">{formatCLP(product.price * quantity)}</p>
      </div>
      <button
        onClick={() => removeFromCart(product._id)}
        className="text-red-400 hover:text-red-600 p-1"
        title="Eliminar"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
