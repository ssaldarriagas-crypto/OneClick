import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CompatibilityPage } from './pages/CompatibilityPage';
import { InfoPage } from './pages/InfoPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { Product, CartItem } from './types';
import { initialProducts } from './data/products';

type Page = 
  | { type: 'home' }
  | { type: 'admin' }
  | { type: 'product'; id: number }
  | { type: 'cart' }
  | { type: 'compatibility' }
  | { type: 'info'; page: string };

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>({ type: 'home' });
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        onNavigate={setCurrentPage}
        cartItemCount={cartItemCount}
        currentPage={currentPage}
      />
      
      <main className="flex-1">
        {currentPage.type === 'home' && (
          <HomePage
            products={products}
            onNavigate={setCurrentPage}
            onAddToCart={addToCart}
          />
        )}
        {currentPage.type === 'admin' && (
          <AdminPage
            products={products}
            onUpdateProducts={setProducts}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage.type === 'product' && (
          <ProductDetailPage
            productId={currentPage.id}
            products={products}
            onNavigate={setCurrentPage}
            onAddToCart={addToCart}
            onUpdateProducts={setProducts}
          />
        )}
        {currentPage.type === 'cart' && (
          <CartPage
            cart={cart}
            onUpdateQuantity={updateCartQuantity}
            onRemove={removeFromCart}
            onClear={clearCart}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage.type === 'compatibility' && (
          <CompatibilityPage
            products={products}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage.type === 'info' && (
          <InfoPage page={currentPage.page} onNavigate={setCurrentPage} />
        )}
      </main>

      <Footer onNavigate={setCurrentPage} />
      <WhatsAppButton />
      <Toaster position="bottom-center" />
    </div>
  );
}