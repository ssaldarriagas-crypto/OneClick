import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, CheckCircle } from 'lucide-react';
import { Product } from '../types.ts';

interface ProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onWhatsAppOrder: () => void;
}

export function ProductDialog({
  product,
  open,
  onOpenChange,
  onWhatsAppOrder,
}: ProductDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-100 rounded-lg overflow-hidden aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="mb-4">
              <Badge className="bg-blue-600 mb-2">{product.category}</Badge>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="mb-4">
              <h4 className="mb-2">Especificaciones</h4>
              <ul className="space-y-2">
                {product.specs.map((spec, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-4 border-t">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Precio</p>
                  <p className="text-blue-600">${product.price.toLocaleString()}</p>
                </div>
              </div>

              <Button onClick={onWhatsAppOrder} className="w-full">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Comprar por WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
