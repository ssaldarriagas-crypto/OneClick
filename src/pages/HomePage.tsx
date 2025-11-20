import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Badge } from '../components/ui/badge';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: any) => void;
  onAddToCart: (product: Product) => void;
}

const categories = [
  { value: 'all', label: 'Todos los Productos', icon: '🖥️' },
  { value: 'gpu', label: 'Tarjetas Gráficas', icon: '🎮' },
  { value: 'cpu', label: 'Procesadores', icon: '⚡' },
  { value: 'ram', label: 'Memorias RAM', icon: '💾' },
  { value: 'storage', label: 'Almacenamiento', icon: '💿' },
  { value: 'motherboard', label: 'Placas Base', icon: '🔌' },
  { value: 'psu', label: 'Fuentes de Poder', icon: '🔋' },
  { value: 'peripherals', label: 'Periféricos', icon: '⌨️' },
  { value: 'accessories', label: 'Accesorios', icon: '🎧' },
];

const brands = ['Todas', 'NVIDIA', 'AMD', 'Intel', 'Corsair', 'ASUS', 'Samsung', 'Logitech', 'G.Skill', 'Western Digital', 'Keychron'];

export function HomePage({ products, onNavigate, onAddToCart }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [sortOrder, setSortOrder] = useState('featured');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          Object.values(p.specs).some(spec =>
            spec.toLowerCase().includes(query)
          )
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== 'Todas') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // Condition filter
    if (selectedCondition !== 'all') {
      filtered = filtered.filter(p => p.condition === selectedCondition);
    }

    // Price range filter
    filtered = filtered.filter(
      p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort
    switch (sortOrder) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, selectedBrand, selectedCondition, priceRange, sortOrder]);

  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 mb-8 text-white">
        <div className="max-w-2xl">
          <h1 className="mb-4">Componentes de PC de Alto Rendimiento</h1>
          <p className="text-lg mb-6 text-blue-50">
            Encuentra los mejores componentes para tu setup gaming o estación de trabajo. Precios competitivos y garantía oficial.
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge className="bg-white text-blue-600 px-4 py-2">✅ Garantía Oficial</Badge>
            <Badge className="bg-white text-blue-600 px-4 py-2">🚚 Envío Gratis</Badge>
            <Badge className="bg-white text-blue-600 px-4 py-2">💳 Pago Seguro</Badge>
            <Badge className="bg-white text-blue-600 px-4 py-2">🔧 Soporte Técnico</Badge>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <div className="mb-12">
          <h2 className="mb-6">Productos Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar por nombre, marca, especificaciones..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-6"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <Button
            key={cat.value}
            variant={selectedCategory === cat.value ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(cat.value)}
            className="whitespace-nowrap"
          >
            <span className="mr-1">{cat.icon}</span>
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          <h3>Filtros Avanzados</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Marca</label>
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {brands.map(brand => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">Condición</label>
            <Select value={selectedCondition} onValueChange={setSelectedCondition}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="new">Nuevo</SelectItem>
                <SelectItem value="used">Usado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">Ordenar por</label>
            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Destacados</SelectItem>
                <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                <SelectItem value="rating">Mejor Valorados</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">
              Rango de Precio: ${priceRange[0]} - ${priceRange[1]}
            </label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={priceRange[0]}
                onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-1/2"
              />
              <Input
                type="number"
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-1/2"
              />
            </div>
          </div>
        </div>

        {(searchQuery || selectedCategory !== 'all' || selectedBrand !== 'Todas' || selectedCondition !== 'all') && (
          <div className="mt-4 pt-4 border-t">
            <Button
              variant="ghost"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedBrand('Todas');
                setSelectedCondition('all');
                setPriceRange([0, 5000]);
              }}
            >
              Limpiar Filtros
            </Button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg">
            <p className="text-gray-500 mb-4">No se encontraron productos con los filtros seleccionados</p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedBrand('Todas');
                setSelectedCondition('all');
              }}
            >
              Limpiar Filtros
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
