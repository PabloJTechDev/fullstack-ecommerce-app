'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Menu, X, LogOut, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-2xl font-bold text-green-600">
            E-Shop
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-gray-700 hover:text-green-600 font-medium">
              Productos
            </Link>
            <Link href="/cart" className="relative text-gray-700 hover:text-green-600">
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link href="/orders" className="text-gray-700 hover:text-green-600 font-medium">
                  Pedidos
                </Link>
                <span className="text-gray-600 flex items-center gap-1">
                  <User size={16} /> {user?.name}
                </span>
                <button onClick={logout} className="text-gray-500 hover:text-red-500" title="Cerrar sesión">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
              >
                Iniciar Sesión
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-gray-700" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/products" className="block text-gray-700 hover:text-green-600 font-medium" onClick={() => setMobileOpen(false)}>
              Productos
            </Link>
            <Link href="/cart" className="block text-gray-700 hover:text-green-600 font-medium" onClick={() => setMobileOpen(false)}>
              Carrito ({itemCount})
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/orders" className="block text-gray-700 hover:text-green-600 font-medium" onClick={() => setMobileOpen(false)}>
                  Pedidos
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{user?.name}</span>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="text-red-500">
                    Cerrar sesión
                  </button>
                </div>
              </>
            ) : (
              <Link href="/auth/login" className="block bg-green-600 text-white px-4 py-2 rounded-lg text-center" onClick={() => setMobileOpen(false)}>
                Iniciar Sesión
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
