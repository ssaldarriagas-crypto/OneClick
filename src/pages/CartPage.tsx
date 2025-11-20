import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { CartItem } from '../types';
import { toast } from 'sonner@2.0.3';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onNavigate: (page: any) => void;
}

export function CartPage({ cart, onUpdateQuantity, onRemove, onClear, onNavigate }: CartPageProps) {
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('El carrito está vacío');
      return;
    }

    const message = cart.map(item => 
      `• ${item.product.name} x${item.quantity} - $${(item.product.price * item.quantity).toLocaleString()}`
    ).join('\n');
    
    const fullMessage = encodeURIComponent(
      `¡Hola! Quiero realizar el siguiente pedido:\n\n${message}\n\nSubtotal: $${subtotal.toLocaleString()}\nEnvío: $${shipping}\nTotal: $${total.toLocaleString()}`
    );
    
    window.open(`https://wa.me/573001234567?text=${fullMessage}`, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-gray-300" />
          <h2 className="mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-8">
            Aún no has agregado productos a tu carrito. Explora nuestro catálogo y encuentra lo que necesitas.
          </p>
          <Button onClick={() => onNavigate({ type: 'home' })}>
            Explorar Productos
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => onNavigate({ type: 'home' })}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Continuar Comprando
      </Button>

      <h1 className="mb-8">Carrito de Compras</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <Card key={item.product.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between mb-2">
                      <button
                        onClick={() => onNavigate({ type: 'product', id: item.product.id })}
                        className="hover:text-blue-600"
                      >
                        <h3>{item.product.name}</h3>
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemove(item.product.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{item.product.brand}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="px-4">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-gray-500">Precio unitario</p>
                        <p className="text-gray-700">${item.product.price.toLocaleString()}</p>
                        <p className="text-blue-600 mt-1">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {item.quantity >= item.product.stock && (
                      <p className="text-sm text-amber-600 mt-2">
                        Stock máximo alcanzado
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Button
            variant="ghost"
            onClick={onClear}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Vaciar Carrito
          </Button>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h3 className="mb-6">Resumen del Pedido</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Envío</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600">Gratis</span>
                    ) : (
                      `$${shipping}`
                    )}
                  </span>
                </div>
                {subtotal < 200 && shipping > 0 && (
                  <p className="text-sm text-gray-500">
                    Envío gratis en compras mayores a $200
                  </p>
                )}
                <Separator />
                <div className="flex justify-between">
                  <span>Total</span>
                  <span className="text-blue-600">${total.toLocaleString()}</span>
                </div>
              </div>

              <Button onClick={handleCheckout} className="w-full mb-3">
                <CreditCard className="w-4 h-4 mr-2" />
                Proceder al Pago
              </Button>

              <Button
                variant="outline"
                onClick={handleCheckout}
                className="w-full"
              >
                Pagar por WhatsApp
              </Button>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm mb-2">Métodos de Pago</h4>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>✓ Tarjeta de Crédito/Débito</p>
                  <p>✓ PSE</p>
                  <p>✓ PayPal</p>
                  <p>✓ Nequi / Daviplata</p>
                  <p>✓ Transferencia Bancaria</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <h4 className="text-sm mb-2">Garantías</h4>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>✓ Garantía oficial del fabricante</p>
                  <p>✓ 30 días para devoluciones</p>
                  <p>✓ Soporte técnico gratuito</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
