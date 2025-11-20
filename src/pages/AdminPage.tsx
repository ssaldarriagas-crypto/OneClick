import { useState } from 'react';
import { Plus, Pencil, Trash2, ArrowLeft, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { Product, Category } from '../types';
import { toast } from 'sonner@2.0.3';

interface AdminPageProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  onNavigate: (page: any) => void;
}

const emptyProduct: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'reviews'> = {
  name: '',
  brand: '',
  category: 'gpu' as Category,
  price: 0,
  stock: 0,
  condition: 'new',
  image: '',
  images: [],
  description: '',
  specs: {},
  compatibility: {},
  featured: false,
};

export function AdminPage({ products, onUpdateProducts, onNavigate }: AdminPageProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<any>(emptyProduct);
  const [specKey, setSpecKey] = useState('');
  const [specValue, setSpecValue] = useState('');

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData(emptyProduct);
    setDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      onUpdateProducts(products.filter(p => p.id !== id));
      toast.success('Producto eliminado');
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.brand || formData.price <= 0) {
      toast.error('Por favor completa todos los campos requeridos');
      return;
    }

    if (editingProduct) {
      // Update
      onUpdateProducts(
        products.map(p => (p.id === editingProduct.id ? { ...formData, id: p.id } : p))
      );
      toast.success('Producto actualizado');
    } else {
      // Add
      const newProduct: Product = {
        ...formData,
        id: Math.max(...products.map(p => p.id), 0) + 1,
        rating: 0,
        reviewCount: 0,
        reviews: [],
      };
      onUpdateProducts([...products, newProduct]);
      toast.success('Producto agregado');
    }

    setDialogOpen(false);
    setFormData(emptyProduct);
  };

  const handleAddSpec = () => {
    if (specKey && specValue) {
      setFormData({
        ...formData,
        specs: { ...formData.specs, [specKey]: specValue },
      });
      setSpecKey('');
      setSpecValue('');
    }
  };

  const handleRemoveSpec = (key: string) => {
    const newSpecs = { ...formData.specs };
    delete newSpecs[key];
    setFormData({ ...formData, specs: newSpecs });
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockProducts = products.filter(p => p.stock < 5 && p.stock > 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => onNavigate({ type: 'home' })}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a la Tienda
      </Button>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="mb-2">Panel de Administración</h1>
          <p className="text-gray-600">Gestiona tu inventario de productos</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Agregar Producto
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">Total Productos</p>
            <p className="text-blue-600">{products.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">Stock Total</p>
            <p className="text-blue-600">{totalStock} unidades</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">Valor Inventario</p>
            <p className="text-blue-600">${totalValue.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">Stock Bajo</p>
            <p className="text-amber-600">{lowStockProducts.length} productos</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Card className="mb-6 border-amber-300 bg-amber-50">
          <CardContent className="p-6">
            <h3 className="mb-3 text-amber-800">⚠️ Productos con Stock Bajo</h3>
            <div className="space-y-2">
              {lowStockProducts.map(p => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <span>{p.name}</span>
                  <Badge variant="outline" className="text-amber-700">
                    {p.stock} restantes
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Products Table */}
      <Card>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2">Producto</th>
                  <th className="text-left py-3 px-2">Categoría</th>
                  <th className="text-left py-3 px-2">Marca</th>
                  <th className="text-right py-3 px-2">Precio</th>
                  <th className="text-right py-3 px-2">Stock</th>
                  <th className="text-center py-3 px-2">Estado</th>
                  <th className="text-right py-3 px-2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="line-clamp-1">{product.name}</p>
                          {product.featured && (
                            <Badge className="text-xs mt-1">Destacado</Badge>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <Badge variant="outline">{product.category}</Badge>
                    </td>
                    <td className="py-3 px-2">{product.brand}</td>
                    <td className="py-3 px-2 text-right">${product.price.toLocaleString()}</td>
                    <td className="py-3 px-2 text-right">
                      <span className={product.stock < 5 ? 'text-amber-600' : ''}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <Badge variant={product.condition === 'new' ? 'default' : 'secondary'}>
                        {product.condition === 'new' ? 'Nuevo' : 'Usado'}
                      </Badge>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(product)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? 'Editar Producto' : 'Agregar Producto'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm mb-2 block">Nombre *</label>
                <Input
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nombre del producto"
                />
              </div>
              <div>
                <label className="text-sm mb-2 block">Marca *</label>
                <Input
                  value={formData.brand}
                  onChange={e => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="Marca"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm mb-2 block">Categoría *</label>
                <Select
                  value={formData.category}
                  onValueChange={value => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpu">Tarjeta Gráfica</SelectItem>
                    <SelectItem value="cpu">Procesador</SelectItem>
                    <SelectItem value="ram">Memoria RAM</SelectItem>
                    <SelectItem value="storage">Almacenamiento</SelectItem>
                    <SelectItem value="motherboard">Placa Base</SelectItem>
                    <SelectItem value="psu">Fuente de Poder</SelectItem>
                    <SelectItem value="peripherals">Periféricos</SelectItem>
                    <SelectItem value="accessories">Accesorios</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm mb-2 block">Precio *</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-sm mb-2 block">Stock *</label>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm mb-2 block">Condición</label>
                <Select
                  value={formData.condition}
                  onValueChange={value => setFormData({ ...formData, condition: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Nuevo</SelectItem>
                    <SelectItem value="used">Usado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured || false}
                    onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">Producto Destacado</span>
                </label>
              </div>
            </div>

            <div>
              <label className="text-sm mb-2 block">Descripción</label>
              <Textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descripción del producto"
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">URL de Imagen *</label>
              <Input
                value={formData.image}
                onChange={e =>
                  setFormData({
                    ...formData,
                    image: e.target.value,
                    images: [e.target.value],
                  })
                }
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">Especificaciones</label>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={specKey}
                    onChange={e => setSpecKey(e.target.value)}
                    placeholder="Nombre (ej: Memoria)"
                    className="flex-1"
                  />
                  <Input
                    value={specValue}
                    onChange={e => setSpecValue(e.target.value)}
                    placeholder="Valor (ej: 24GB GDDR6X)"
                    className="flex-1"
                  />
                  <Button onClick={handleAddSpec} type="button">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(formData.specs).map(([key, value]) => (
                    <Badge key={key} variant="secondary" className="gap-2">
                      {key}: {value}
                      <button
                        onClick={() => handleRemoveSpec(key)}
                        className="hover:text-red-600"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Guardar</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
