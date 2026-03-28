'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { formatCLP } from '@/lib/utils';

interface Product {
  _id: string;
  name: string;
  description?: string;
  price: number;
  stock?: number;
  image?: string;
  category?: string;
}

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    if (params.id) {
      api
        .get(`/products/${params.id}`)
        .then((res) => setProduct(res.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">Cargando...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">Producto no encontrado</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/products" className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 mb-6">
        <ArrowLeft size={18} /> Volver a productos
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-gray-200 rounded-xl h-80 md:h-[400px] flex items-center justify-center overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400">Sin imagen</span>
          )}
        </div>

        <div>
          {product.category && (
            <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full mb-3">
              {product.category}
            </span>
          )}
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-green-600 mb-4">{formatCLP(product.price)}</p>

          {product.description && (
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          )}

          {product.stock !== undefined && (
            <p className="text-sm text-gray-500 mb-6">
              Stock disponible: <span className="font-medium text-gray-700">{product.stock}</span>
            </p>
          )}

          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 font-medium">Cantidad:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              addToCart(
                { _id: product._id, name: product.name, price: product.price, image: product.image, category: product.category },
                quantity
              );
            }}
            className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 font-semibold text-lg transition-colors"
          >
            <ShoppingCart size={22} />
            Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}
