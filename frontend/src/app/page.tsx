'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import api from '@/lib/api';
import ProductCard from '@/components/ProductCard';

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category?: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/products')
      .then((res) => setProducts(res.data.slice(0, 6)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Tu tienda online</h1>
          <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Encuentra los mejores productos al mejor precio. Compra fácil, rápido y seguro.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
          >
            Ver Productos <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Productos Destacados</h2>
        {loading ? (
          <div className="text-center text-gray-500 py-12">Cargando productos...</div>
        ) : products.length === 0 ? (
          <div className="text-center text-gray-500 py-12">No hay productos disponibles</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product._id} href={`/products/${product._id}`}>
                <ProductCard product={product} />
              </Link>
            ))}
          </div>
        )}
        {products.length > 0 && (
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="text-green-600 hover:text-green-700 font-semibold inline-flex items-center gap-1"
            >
              Ver todos los productos <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
