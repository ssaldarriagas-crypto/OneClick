import { ShoppingCart, Eye, Star, Package } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onNavigate: (page: any) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onNavigate, onAddToCart }: ProductCardProps) {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hola! Me interesa el producto:\n${product.name}\nPrecio: $${product.price.toLocaleString()}`
    );
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <Badge className="bg-blue-600">{product.brand}</Badge>
          {product.featured && (
            <Badge className="bg-yellow-500">⭐ Destacado</Badge>
          )}
          {product.stock < 5 && product.stock > 0 && (
            <Badge variant="destructive">¡Últimas unidades!</Badge>
          )}
          {product.stock === 0 && (
            <Badge variant="secondary">Agotado</Badge>
          )}
        </div>
        {product.discount && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-red-600">-{product.discount}%</Badge>
          </div>
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onNavigate({ type: 'product', id: product.id })}
          >
            <Eye className="w-4 h-4 mr-1" />
            Ver Detalles
          </Button>
        </div>
      </div>

      <CardContent className="pt-4 flex-1 flex flex-col">
        <div className="mb-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {getCategoryLabel(product.category)}
          </span>
        </div>
        <button
          onClick={() => onNavigate({ type: 'product', id: product.id })}
          className="text-left"
        >
          <h3 className="mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </button>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
          </div>
          <span className="text-sm text-gray-500">({product.reviewCount})</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 mt-auto">
          <Package className="w-4 h-4" />
          <span>{product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-0 border-t mt-auto">
        <div>
          <p className="text-sm text-gray-500">Precio</p>
          <div className="flex items-center gap-2">
            <p className="text-blue-600">${product.price.toLocaleString()}</p>
            {product.discount && (
              <span className="text-xs text-gray-400 line-through">
                ${Math.round(product.price / (1 - product.discount / 100)).toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => onAddToCart(product)}
            size="sm"
            disabled={product.stock === 0}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    gpu: 'Tarjeta Gráfica',
    cpu: 'Procesador',
    ram: 'Memoria RAM',
    storage: 'Almacenamiento',
    motherboard: 'Placa Base',
    psu: 'Fuente de Poder',
    peripherals: 'Periférico',
    accessories: 'Accesorio',
  };
  return labels[category] || category;
}
