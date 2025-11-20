import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

export function WhatsAppButton() {
  const handleClick = () => {
    const message = encodeURIComponent(
      'Hola! Me gustaría recibir más información sobre sus productos de componentes de PC.'
    );
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all bg-green-600 hover:bg-green-700 z-50 p-0 animate-pulse hover:animate-none"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </Button>
  );
}
