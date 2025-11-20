import { Product } from '../types';

export const initialProducts: Product[] = [
  {
    id: 1,
    name: 'NVIDIA GeForce RTX 4090',
    brand: 'NVIDIA',
    category: 'gpu',
    price: 1799,
    stock: 5,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500',
    images: [
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500',
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500'
    ],
    description: 'La tarjeta gráfica más potente del mercado, ideal para gaming 4K y tareas profesionales de renderizado.',
    specs: {
      'Memoria': '24GB GDDR6X',
      'Boost Clock': '2520 MHz',
      'CUDA Cores': '16384',
      'TDP': '450W',
      'Conectores': '3x DisplayPort 1.4a, 1x HDMI 2.1',
      'Ray Tracing': 'Sí - 3ra Gen',
      'DLSS': 'DLSS 3.0'
    },
    compatibility: {
      formFactor: 'ATX',
      wattage: 850
    },
    rating: 4.8,
    reviewCount: 124,
    reviews: [
      {
        id: 1,
        userName: 'Juan Pérez',
        rating: 5,
        date: '2025-01-15',
        comment: 'Increíble rendimiento en 4K. Vale cada peso.',
        verified: true
      },
      {
        id: 2,
        userName: 'María González',
        rating: 5,
        date: '2025-01-10',
        comment: 'Perfecta para diseño 3D y gaming. Muy satisfecha.',
        verified: true
      }
    ],
    featured: true
  },
  {
    id: 2,
    name: 'AMD Ryzen 9 7950X',
    brand: 'AMD',
    category: 'cpu',
    price: 599,
    stock: 12,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=500',
    images: ['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=500'],
    description: 'Procesador de 16 núcleos y 32 hilos, perfecto para multitarea extrema y productividad.',
    specs: {
      'Núcleos / Hilos': '16 / 32',
      'Frecuencia Base': '4.5 GHz',
      'Frecuencia Boost': '5.7 GHz',
      'Cache Total': '80MB',
      'TDP': '170W',
      'Socket': 'AM5',
      'Tecnología': '5nm'
    },
    compatibility: {
      socket: 'AM5',
      chipset: ['X670', 'B650']
    },
    rating: 4.7,
    reviewCount: 89,
    reviews: [],
    featured: true
  },
  {
    id: 3,
    name: 'Corsair Vengeance DDR5 32GB',
    brand: 'Corsair',
    category: 'ram',
    price: 159,
    stock: 25,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=500',
    images: ['https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=500'],
    description: 'Kit de memoria DDR5 de alto rendimiento con disipador de calor integrado.',
    specs: {
      'Capacidad': '32GB (2x16GB)',
      'Tipo': 'DDR5',
      'Velocidad': '6000 MHz',
      'Latencia': 'CL36',
      'Voltaje': '1.35V',
      'RGB': 'No'
    },
    compatibility: {
      ramType: 'DDR5'
    },
    rating: 4.6,
    reviewCount: 67,
    reviews: [],
    featured: false
  },
  {
    id: 4,
    name: 'Samsung 990 PRO 2TB NVMe',
    brand: 'Samsung',
    category: 'storage',
    price: 179,
    stock: 30,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    images: ['https://images.unsplash.com/photo-597872200969-2b65d56bd16b?w=500'],
    description: 'SSD NVMe de alta velocidad con tecnología PCIe 4.0 para tiempos de carga ultrarrápidos.',
    specs: {
      'Capacidad': '2TB',
      'Interfaz': 'NVMe PCIe 4.0 x4',
      'Lectura Secuencial': '7450 MB/s',
      'Escritura Secuencial': '6900 MB/s',
      'Factor de Forma': 'M.2 2280',
      'MTBF': '1.5M horas',
      'Garantía': '5 años'
    },
    compatibility: {
      formFactor: 'M.2 2280'
    },
    rating: 4.9,
    reviewCount: 156,
    reviews: [],
    featured: true
  },
  {
    id: 5,
    name: 'ASUS ROG Strix X670E-E',
    brand: 'ASUS',
    category: 'motherboard',
    price: 449,
    stock: 8,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=500',
    images: ['https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=500'],
    description: 'Placa base premium con soporte para procesadores AMD Ryzen serie 7000 y conectividad PCIe 5.0.',
    specs: {
      'Socket': 'AM5',
      'Chipset': 'AMD X670E',
      'Memoria': 'DDR5, hasta 128GB',
      'Slots PCIe': '1x PCIe 5.0 x16, 2x PCIe 4.0 x16',
      'M.2 Slots': '4x M.2 (PCIe 5.0/4.0)',
      'USB': '1x USB 3.2 Gen 2x2 Type-C',
      'Red': '2.5G LAN + WiFi 6E',
      'RGB': 'Aura Sync'
    },
    compatibility: {
      socket: 'AM5',
      chipset: ['X670E'],
      ramType: 'DDR5',
      formFactor: 'ATX'
    },
    rating: 4.7,
    reviewCount: 45,
    reviews: [],
    featured: false
  },
  {
    id: 6,
    name: 'Corsair RM1000e 1000W 80+ Gold',
    brand: 'Corsair',
    category: 'psu',
    price: 189,
    stock: 15,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=500',
    images: ['https://images.unsplash.com/photo-1562976540-1502c2145186?w=500'],
    description: 'Fuente de poder modular completamente con certificación 80+ Gold y 10 años de garantía.',
    specs: {
      'Potencia': '1000W',
      'Certificación': '80+ Gold',
      'Modular': 'Completamente Modular',
      'Ventilador': '135mm',
      'Protecciones': 'OVP, UVP, OPP, OTP, SCP',
      'Garantía': '10 años',
      'Factor de Forma': 'ATX'
    },
    compatibility: {
      wattage: 1000,
      formFactor: 'ATX'
    },
    rating: 4.8,
    reviewCount: 92,
    reviews: [],
    featured: false
  },
  {
    id: 7,
    name: 'Logitech G Pro X Superlight',
    brand: 'Logitech',
    category: 'peripherals',
    price: 129,
    stock: 40,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500'],
    description: 'Mouse gaming inalámbrico ultraligero diseñado para esports profesionales.',
    specs: {
      'Tipo': 'Mouse Gaming Inalámbrico',
      'Sensor': 'HERO 25K',
      'DPI': '100-25,600',
      'Peso': '63g',
      'Batería': 'Hasta 70 horas',
      'Conectividad': 'LIGHTSPEED Wireless',
      'Botones': '5 programables'
    },
    compatibility: {},
    rating: 4.9,
    reviewCount: 234,
    reviews: [],
    featured: true
  },
  {
    id: 8,
    name: 'Keychron Q1 Pro',
    brand: 'Keychron',
    category: 'peripherals',
    price: 199,
    stock: 18,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500',
    images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?w=500'],
    description: 'Teclado mecánico personalizable con construcción de aluminio y switches hot-swappable.',
    specs: {
      'Tipo': 'Teclado Mecánico 75%',
      'Switches': 'Hot-swappable (Gateron Pro)',
      'Conectividad': 'USB-C / Bluetooth 5.1',
      'Material': 'Cuerpo de aluminio CNC',
      'Retroiluminación': 'RGB por tecla',
      'Layout': 'ANSI/ISO',
      'Batería': 'Hasta 100 horas'
    },
    compatibility: {},
    rating: 4.8,
    reviewCount: 178,
    reviews: [],
    featured: false
  },
  {
    id: 9,
    name: 'Intel Core i9-14900K',
    brand: 'Intel',
    category: 'cpu',
    price: 589,
    stock: 10,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=500',
    images: ['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=500'],
    description: 'Procesador Intel de 14ta generación con 24 núcleos para máximo rendimiento.',
    specs: {
      'Núcleos / Hilos': '24 (8P+16E) / 32',
      'Frecuencia Base P-Core': '3.2 GHz',
      'Frecuencia Boost': '6.0 GHz',
      'Cache': '36MB Intel Smart Cache',
      'TDP': '125W (253W Max)',
      'Socket': 'LGA 1700',
      'Gráficos': 'Intel UHD 770'
    },
    compatibility: {
      socket: 'LGA1700',
      chipset: ['Z790', 'B760', 'H770']
    },
    rating: 4.6,
    reviewCount: 76,
    reviews: [],
    featured: false
  },
  {
    id: 10,
    name: 'AMD Radeon RX 7900 XTX',
    brand: 'AMD',
    category: 'gpu',
    price: 999,
    stock: 7,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500',
    images: ['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500'],
    description: 'Tarjeta gráfica AMD de gama alta con arquitectura RDNA 3 para gaming 4K.',
    specs: {
      'Memoria': '24GB GDDR6',
      'Boost Clock': '2500 MHz',
      'Stream Processors': '6144',
      'TDP': '355W',
      'Conectores': '2x DisplayPort 2.1, 1x HDMI 2.1',
      'Ray Tracing': 'Sí',
      'FSR': 'FidelityFX Super Resolution 3'
    },
    compatibility: {
      formFactor: 'ATX',
      wattage: 800
    },
    rating: 4.5,
    reviewCount: 58,
    reviews: [],
    featured: false
  },
  {
    id: 11,
    name: 'G.Skill Trident Z5 RGB 64GB',
    brand: 'G.Skill',
    category: 'ram',
    price: 299,
    stock: 14,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=500',
    images: ['https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=500'],
    description: 'Kit de memoria DDR5 premium con iluminación RGB y perfiles XMP 3.0.',
    specs: {
      'Capacidad': '64GB (2x32GB)',
      'Tipo': 'DDR5',
      'Velocidad': '6400 MHz',
      'Latencia': 'CL32',
      'Voltaje': '1.4V',
      'RGB': 'Sí - Personalizable'
    },
    compatibility: {
      ramType: 'DDR5'
    },
    rating: 4.7,
    reviewCount: 42,
    reviews: [],
    featured: false
  },
  {
    id: 12,
    name: 'WD Black SN850X 4TB',
    brand: 'Western Digital',
    category: 'storage',
    price: 349,
    stock: 20,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    images: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500'],
    description: 'SSD NVMe Gen4 optimizado para gaming con gran capacidad de almacenamiento.',
    specs: {
      'Capacidad': '4TB',
      'Interfaz': 'NVMe PCIe 4.0 x4',
      'Lectura Secuencial': '7300 MB/s',
      'Escritura Secuencial': '6600 MB/s',
      'Factor de Forma': 'M.2 2280',
      'Disipador': 'Opcional',
      'Garantía': '5 años'
    },
    compatibility: {
      formFactor: 'M.2 2280'
    },
    rating: 4.8,
    reviewCount: 103,
    reviews: [],
    featured: false
  }
];
