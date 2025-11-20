import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="mb-4">PC Components Store</h3>
            <p className="text-gray-400 text-sm">
              Tu tienda especializada en componentes de computador de alto rendimiento. Calidad garantizada y los mejores precios del mercado.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Información</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate({ type: 'info', page: 'terminos' })}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Términos y Condiciones
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ type: 'info', page: 'garantias' })}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Garantías y Devoluciones
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ type: 'info', page: 'faq' })}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Preguntas Frecuentes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ type: 'info', page: 'contacto' })}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contacto y Soporte
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ type: 'info', page: 'blog' })}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Blog de Tecnología
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Tarjetas Gráficas</li>
              <li className="text-gray-400">Procesadores</li>
              <li className="text-gray-400">Memorias RAM</li>
              <li className="text-gray-400">Almacenamiento</li>
              <li className="text-gray-400">Placas Base</li>
              <li className="text-gray-400">Fuentes de Poder</li>
              <li className="text-gray-400">Periféricos</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+57 300 123 4567</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>ventas@pcstore.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Bogotá, Colombia</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="mb-3">Síguenos</h4>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-pink-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-blue-400 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-red-600 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2025 PC Components Store. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <span>🔒 Pagos Seguros</span>
              <span>📦 Envíos a Todo el País</span>
              <span>✅ Garantía Oficial</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
