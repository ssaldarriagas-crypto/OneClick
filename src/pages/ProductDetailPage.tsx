import { useState } from 'react';
import { ArrowLeft, ShoppingCart, Star, Package, Shield, Truck, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { Product, Review } from '../types';
import { toast } from 'sonner@2.0.3';

interface ProductDetailPageProps {
  productId: number;
  products: Product[];
  onNavigate: (page: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onUpdateProducts: (products: Product[]) => void;
}

export function ProductDetailPage({ productId, products, onNavigate, onAddToCart, onUpdateProducts }: ProductDetailPageProps) {
  const product = products.find(p => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', userName: '' });

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 mb-4">Producto no encontrado</p>
        <Button onClick={() => onNavigate({ type: 'home' })}>
          Volver al Inicio
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`${quantity} ${quantity === 1 ? 'unidad agregada' : 'unidades agregadas'} al carrito`);
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hola! Me interesa comprar:\n${product.name}\nCantidad: ${quantity}\nPrecio: $${(product.price * quantity).toLocaleString()}`
    );
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Enlace copiado al portapapeles');
    }
  };

  const handleSubmitReview = () => {
    if (!newReview.userName || !newReview.comment) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    const review: Review = {
      id: Date.now(),
      userName: newReview.userName,
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      comment: newReview.comment,
      verified: false,
    };

    const updatedProducts = products.map(p =>
      p.id === product.id
        ? {
            ...p,
            reviews: [...p.reviews, review],
            reviewCount: p.reviewCount + 1,
            rating: (p.rating * p.reviewCount + newReview.rating) / (p.reviewCount + 1),
          }
        : p
    );

    onUpdateProducts(updatedProducts);
    setNewReview({ rating: 5, comment: '', userName: '' });
    toast.success('¡Gracias por tu reseña!');
  };

  const relatedProducts = products.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => onNavigate({ type: 'home' })}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a Productos
      </Button>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div>
          <div className="bg-gray-100 rounded-lg aspect-square mb-4 overflow-hidden">
            <img
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === idx ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <Badge className="mb-2">{product.brand}</Badge>
              <h1 className="mb-2">{product.name}</h1>
            </div>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span>{product.rating} ({product.reviewCount} reseñas)</span>
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="mb-6">
            <div className="flex items-baseline gap-3 mb-2">
              <p className="text-blue-600">${product.price.toLocaleString()}</p>
              {product.discount && (
                <>
                  <span className="text-gray-400 line-through">
                    ${Math.round(product.price / (1 - product.discount / 100)).toLocaleString()}
                  </span>
                  <Badge className="bg-red-600">-{product.discount}%</Badge>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <Package className={`w-5 h-5 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`} />
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
              {product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
            </span>
            {product.stock > 0 && product.stock < 5 && (
              <Badge variant="destructive">¡Últimas unidades!</Badge>
            )}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </Button>
              <span className="px-4">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={quantity >= product.stock}
              >
                +
              </Button>
            </div>
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Agregar al Carrito
            </Button>
            <Button onClick={handleWhatsAppOrder} variant="outline">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <Shield className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm">Garantía Oficial</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm">Envío Gratis</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <MessageCircle className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm">Soporte 24/7</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="specs" className="mb-12">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="specs">Especificaciones</TabsTrigger>
          <TabsTrigger value="compatibility">Compatibilidad</TabsTrigger>
          <TabsTrigger value="reviews">Reseñas ({product.reviewCount})</TabsTrigger>
        </TabsList>

        <TabsContent value="specs" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">{key}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compatibility" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">Información de Compatibilidad</h3>
              {Object.keys(product.compatibility).length > 0 ? (
                <div className="space-y-3">
                  {product.compatibility.socket && (
                    <div className="flex items-center gap-2">
                      <Badge>Socket: {product.compatibility.socket}</Badge>
                    </div>
                  )}
                  {product.compatibility.chipset && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Chipsets compatibles:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.compatibility.chipset.map(chip => (
                          <Badge key={chip} variant="outline">{chip}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {product.compatibility.ramType && (
                    <div className="flex items-center gap-2">
                      <Badge>Tipo de RAM: {product.compatibility.ramType}</Badge>
                    </div>
                  )}
                  {product.compatibility.wattage && (
                    <div className="flex items-center gap-2">
                      <Badge>Fuente recomendada: {product.compatibility.wattage}W+</Badge>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-600">No hay requisitos específicos de compatibilidad</p>
              )}
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => onNavigate({ type: 'compatibility' })}
              >
                Verificar Compatibilidad con Otros Componentes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-6">
            {/* Review Form */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Escribir una Reseña</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm mb-2 block">Tu nombre</label>
                    <Input
                      value={newReview.userName}
                      onChange={e => setNewReview({ ...newReview, userName: e.target.value })}
                      placeholder="Nombre"
                    />
                  </div>
                  <div>
                    <label className="text-sm mb-2 block">Calificación</label>
                    <div className="flex gap-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              i < newReview.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm mb-2 block">Tu opinión</label>
                    <Textarea
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                      placeholder="Comparte tu experiencia con este producto..."
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleSubmitReview}>Publicar Reseña</Button>
                </div>
              </CardContent>
            </Card>

            {/* Reviews List */}
            {product.reviews.map(review => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span>{review.userName}</span>
                        {review.verified && (
                          <Badge variant="outline" className="text-xs">
                            ✓ Compra verificada
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="mb-6">Productos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <Card key={p.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate({ type: 'product', id: p.id })}>
                <div className="aspect-square bg-gray-100">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-4">
                  <h4 className="mb-2 line-clamp-2">{p.name}</h4>
                  <p className="text-blue-600">${p.price.toLocaleString()}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
