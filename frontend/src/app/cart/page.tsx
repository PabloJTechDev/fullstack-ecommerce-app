'use client';

import { useRouter } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import CartItemComponent from '@/components/CartItem';
import { formatCLP } from '@/lib/utils';
import api from '@/lib/api';
import Link from 'next/link';

export default function CartPage() {
  const { items, total, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleOrder = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    try {
      await api.post('/orders', {
        items: items.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
      });
      clearCart();
      router.push('/orders');
    } catch {
      alert('Error al crear el pedido');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h1>
        <p className="text-gray-500 mb-6">Agrega productos para comenzar</p>
        <Link
          href="/products"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-medium"
        >
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Carrito de Compras</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <CartItemComponent key={item.product._id} item={item} />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-semibold text-gray-700">Total</span>
          <span className="text-2xl font-bold text-green-600">{formatCLP(total)}</span>
        </div>
        <button
          onClick={handleOrder}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold text-lg transition-colors"
        >
          Realizar Pedido
        </button>
        {!isAuthenticated && (
          <p className="text-sm text-gray-500 mt-3 text-center">
            Debes{' '}
            <Link href="/auth/login" className="text-green-600 hover:underline">
              iniciar sesión
            </Link>{' '}
            para realizar un pedido
          </p>
        )}
      </div>
    </div>
  );
}
