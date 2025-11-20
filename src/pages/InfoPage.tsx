import { ArrowLeft, Shield, Package, CreditCard, HelpCircle, FileText, Newspaper } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

interface InfoPageProps {
  page: string;
  onNavigate: (page: any) => void;
}

export function InfoPage({ page, onNavigate }: InfoPageProps) {
  const renderContent = () => {
    switch (page) {
      case 'terminos':
        return <TerminosPage />;
      case 'garantias':
        return <GarantiasPage />;
      case 'faq':
        return <FAQPage />;
      case 'contacto':
        return <ContactoPage />;
      case 'blog':
        return <BlogPage />;
      default:
        return <div>Página no encontrada</div>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => onNavigate({ type: 'home' })} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver al Inicio
      </Button>
      {renderContent()}
    </div>
  );
}

function TerminosPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-8 h-8 text-blue-600" />
        <h1>Términos y Condiciones</h1>
      </div>

      <Card>
        <CardContent className="p-8 prose max-w-none">
          <h2>1. Aceptación de Términos</h2>
          <p>
            Al acceder y utilizar este sitio web, aceptas estar sujeto a estos términos y condiciones de uso,
            todas las leyes y regulaciones aplicables, y aceptas que eres responsable del cumplimiento de
            todas las leyes locales aplicables.
          </p>

          <h2>2. Productos y Precios</h2>
          <p>
            Todos los productos y precios están sujetos a cambios sin previo aviso. Nos esforzamos por
            proporcionar información precisa sobre los productos, pero no garantizamos que las descripciones
            sean completas, confiables, actuales o libres de errores.
          </p>

          <h2>3. Compras</h2>
          <p>
            Al realizar una compra, garantizas que tienes al menos 18 años o que cuentas con el consentimiento
            de tus padres o tutores. Nos reservamos el derecho de rechazar cualquier pedido por cualquier motivo.
          </p>

          <h2>4. Pagos</h2>
          <p>
            Aceptamos varios métodos de pago incluyendo tarjetas de crédito, débito, PSE, PayPal, Nequi y
            Daviplata. Todos los pagos se procesan de forma segura a través de pasarelas de pago certificadas.
          </p>

          <h2>5. Envíos</h2>
          <p>
            Los tiempos de envío son estimados y pueden variar según la ubicación y disponibilidad del producto.
            No somos responsables por retrasos causados por la empresa de mensajería o eventos fuera de nuestro control.
          </p>

          <h2>6. Propiedad Intelectual</h2>
          <p>
            Todo el contenido de este sitio, incluyendo textos, gráficos, logos, imágenes y software, es
            propiedad de PC Components Store o de sus proveedores de contenido y está protegido por leyes de
            propiedad intelectual.
          </p>

          <h2>7. Limitación de Responsabilidad</h2>
          <p>
            No seremos responsables de ningún daño directo, indirecto, incidental, consecuente o punitivo que
            surja del uso o la imposibilidad de usar nuestros productos o servicios.
          </p>

          <p className="text-sm text-gray-600 mt-8">
            Última actualización: Enero 2025
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function GarantiasPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-8 h-8 text-blue-600" />
        <h1>Garantías y Devoluciones</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <Shield className="w-12 h-12 mx-auto mb-3 text-blue-600" />
            <h3 className="mb-2">Garantía Oficial</h3>
            <p className="text-sm text-gray-600">
              Todos nuestros productos cuentan con garantía oficial del fabricante
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Package className="w-12 h-12 mx-auto mb-3 text-blue-600" />
            <h3 className="mb-2">30 Días</h3>
            <p className="text-sm text-gray-600">
              Política de devolución de 30 días sin preguntas
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <CreditCard className="w-12 h-12 mx-auto mb-3 text-blue-600" />
            <h3 className="mb-2">Reembolso Total</h3>
            <p className="text-sm text-gray-600">
              Reembolso completo en productos defectuosos
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-8">
          <h2 className="mb-4">Garantía del Fabricante</h2>
          <p className="mb-4">
            Todos nuestros productos nuevos incluyen garantía oficial del fabricante con los siguientes períodos típicos:
          </p>
          <ul className="space-y-2 mb-6">
            <li>• <strong>Tarjetas Gráficas:</strong> 2-3 años</li>
            <li>• <strong>Procesadores:</strong> 3 años</li>
            <li>• <strong>Memorias RAM:</strong> Garantía de por vida</li>
            <li>• <strong>SSDs:</strong> 3-5 años o TBW (lo que ocurra primero)</li>
            <li>• <strong>Fuentes de Poder:</strong> 5-10 años</li>
            <li>• <strong>Placas Base:</strong> 3 años</li>
            <li>• <strong>Periféricos:</strong> 1-2 años</li>
          </ul>

          <h2 className="mb-4">Política de Devoluciones</h2>
          <p className="mb-4">
            Puedes devolver cualquier producto dentro de los 30 días posteriores a la compra si:
          </p>
          <ul className="space-y-2 mb-6">
            <li>• El producto está en su empaque original</li>
            <li>• No ha sido usado o dañado</li>
            <li>• Incluye todos los accesorios y documentación</li>
            <li>• Tienes el comprobante de compra</li>
          </ul>

          <h2 className="mb-4">Proceso de Garantía</h2>
          <ol className="space-y-2 mb-6 list-decimal list-inside">
            <li>Contacta con nuestro soporte técnico</li>
            <li>Proporciona el número de orden y descripción del problema</li>
            <li>Nuestro equipo evaluará el caso</li>
            <li>Si aplica, te enviaremos una guía de devolución</li>
            <li>Una vez recibido, procesaremos el reemplazo o reembolso</li>
          </ol>

          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm">
              <strong>Nota:</strong> Los productos con señales de daño físico, uso inadecuado o modificaciones
              no autorizadas no están cubiertos por la garantía.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <HelpCircle className="w-8 h-8 text-blue-600" />
        <h1>Preguntas Frecuentes</h1>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        <AccordionItem value="item-1">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Cómo puedo realizar una compra?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Puedes agregar productos al carrito y proceder al pago, o contactarnos directamente por
              WhatsApp para recibir asesoría personalizada y completar tu compra.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-2">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Qué métodos de pago aceptan?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Aceptamos tarjetas de crédito y débito, PSE, PayPal, Nequi, Daviplata y transferencias bancarias.
              Todos los pagos se procesan de forma segura.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-3">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Cuánto tarda el envío?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Los envíos a ciudades principales tardan 1-3 días hábiles. Para otras ubicaciones, puede tomar
              hasta 5-7 días hábiles. Ofrecemos envío gratis en compras superiores a $200.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-4">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Los productos son originales?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Sí, todos nuestros productos son 100% originales y cuentan con garantía oficial del fabricante.
              Somos distribuidores autorizados de las principales marcas.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-5">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Puedo cambiar o devolver un producto?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Sí, tienes 30 días para devolver cualquier producto siempre que esté en su empaque original y
              sin usar. Los productos defectuosos pueden cambiarse sin costo adicional.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-6">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Ofrecen servicio técnico?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Sí, ofrecemos soporte técnico gratuito para todos nuestros clientes. Puedes contactarnos por
              WhatsApp, email o teléfono para resolver cualquier duda técnica.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-7">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Cómo sé si los componentes son compatibles?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Contamos con un verificador de compatibilidad en nuestra página. También puedes contactar a
              nuestros expertos para recibir asesoría personalizada sobre tu build.
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="item-8">
          <Card>
            <AccordionTrigger className="px-6 py-4">
              <span>¿Hacen envíos a toda Colombia?</span>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
              Sí, hacemos envíos a todo el territorio colombiano. Los costos y tiempos de envío varían según
              la ubicación.
            </AccordionContent>
          </Card>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function ContactoPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="mb-6">Contacto y Soporte</h1>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">Información de Contacto</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Teléfono / WhatsApp</p>
                <a href="tel:+573001234567" className="text-blue-600 hover:underline">
                  +57 300 123 4567
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <a href="mailto:ventas@pcstore.com" className="text-blue-600 hover:underline">
                  ventas@pcstore.com
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Soporte Técnico</p>
                <a href="mailto:soporte@pcstore.com" className="text-blue-600 hover:underline">
                  soporte@pcstore.com
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Dirección</p>
                <p>Calle 123 #45-67, Bogotá, Colombia</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">Horarios de Atención</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Lunes a Viernes</p>
                <p>9:00 AM - 7:00 PM</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Sábados</p>
                <p>10:00 AM - 5:00 PM</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Domingos y Festivos</p>
                <p>Cerrado</p>
              </div>
              <div className="pt-3 border-t">
                <p className="text-sm text-gray-600">WhatsApp 24/7</p>
                <p className="text-sm">Respuesta automática disponible</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-8">
          <h3 className="mb-6">Visítanos</h3>
          <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
            <p className="text-gray-500">Mapa de ubicación</p>
          </div>
          <p className="text-gray-600">
            Estamos ubicados en el centro de Bogotá, con fácil acceso en transporte público y estacionamiento
            disponible. ¡Ven y conoce nuestro showroom con los últimos componentes!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function BlogPage() {
  const articles = [
    {
      id: 1,
      title: 'Guía Completa: Cómo Elegir tu Primera Tarjeta Gráfica',
      date: '15 Enero 2025',
      category: 'Guías',
      excerpt: 'Todo lo que necesitas saber para elegir la GPU perfecta para tu presupuesto y necesidades.',
    },
    {
      id: 2,
      title: 'DDR4 vs DDR5: ¿Vale la Pena Actualizar?',
      date: '10 Enero 2025',
      category: 'Comparativas',
      excerpt: 'Comparamos el rendimiento y precio de las memorias DDR4 y DDR5 en 2025.',
    },
    {
      id: 3,
      title: 'Los Mejores Procesadores para Gaming en 2025',
      date: '5 Enero 2025',
      category: 'Reviews',
      excerpt: 'Analizamos los CPUs más potentes para gaming este año, desde presupuesto hasta gama alta.',
    },
    {
      id: 4,
      title: 'Optimiza tu PC: Guía de Mantenimiento',
      date: '28 Diciembre 2024',
      category: 'Tutoriales',
      excerpt: 'Consejos prácticos para mantener tu PC en óptimas condiciones y alargar su vida útil.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Newspaper className="w-8 h-8 text-blue-600" />
        <h1>Blog de Tecnología</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {articles.map(article => (
          <Card key={article.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-blue-600">{article.category}</span>
                <span className="text-sm text-gray-500">• {article.date}</span>
              </div>
              <h3 className="mb-3">{article.title}</h3>
              <p className="text-gray-600 mb-4">{article.excerpt}</p>
              <Button variant="outline" size="sm">
                Leer Más →
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
