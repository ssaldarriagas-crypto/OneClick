import { ShoppingCart, Search, Menu, Shield, User } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState } from 'react';

interface HeaderProps {
  onNavigate: (page: any) => void;
  cartItemCount: number;
  currentPage: any;
}

export function Header({ onNavigate, cartItemCount, currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm border-b">
          <div className="flex items-center gap-4 text-gray-600">
            <span className="hidden sm:inline">📞 +57 314 7328299</span>
            <span className="hidden md:inline">📧 oneclick@pcstore.com</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate({ type: 'info', page: 'garantias' })}
              className="hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              <Shield className="w-4 h-4" />
              <span className="hidden sm:inline">Garantías</span>
            </button>
            <button
              onClick={() => onNavigate({ type: 'admin' })}
              className="hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <button
            onClick={() => onNavigate({ type: 'home' })}
            className="flex items-center gap-2"
          >
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-2 rounded-lg">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h2 className="text-blue-600">OneClick</h2>
              <p className="text-xs text-gray-500">Hardware de Alto Rendimiento</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => onNavigate({ type: 'home' })}
              className={`transition-colors ${
                currentPage.type === 'home' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Productos
            </button>
            <button
              onClick={() => onNavigate({ type: 'compatibility' })}
              className={`transition-colors ${
                currentPage.type === 'compatibility' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Verificar Compatibilidad
            </button>
            <button
              onClick={() => onNavigate({ type: 'info', page: 'faq' })}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => onNavigate({ type: 'info', page: 'blog' })}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Blog
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => onNavigate({ type: 'cart' })}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-600">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-3">
              <button
                onClick={() => {
                  onNavigate({ type: 'home' });
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-blue-600"
              >
                Productos
              </button>
              <button
                onClick={() => {
                  onNavigate({ type: 'compatibility' });
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-blue-600"
              >
                Verificar Compatibilidad
              </button>
              <button
                onClick={() => {
                  onNavigate({ type: 'info', page: 'faq' });
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-blue-600"
              >
                FAQ
              </button>
              <button
                onClick={() => {
                  onNavigate({ type: 'info', page: 'blog' });
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-blue-600"
              >
                Blog
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
