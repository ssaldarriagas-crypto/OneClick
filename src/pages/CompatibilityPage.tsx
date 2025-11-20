import { useState, useMemo } from 'react';
import { ArrowLeft, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { Product, CompatibilityCheck } from '../types';

interface CompatibilityPageProps {
  products: Product[];
  onNavigate: (page: any) => void;
}

export function CompatibilityPage({ products, onNavigate }: CompatibilityPageProps) {
  const [selected, setSelected] = useState<CompatibilityCheck>({});

  const cpus = products.filter(p => p.category === 'cpu');
  const motherboards = products.filter(p => p.category === 'motherboard');
  const rams = products.filter(p => p.category === 'ram');
  const gpus = products.filter(p => p.category === 'gpu');
  const psus = products.filter(p => p.category === 'psu');
  const storages = products.filter(p => p.category === 'storage');

  const compatibility = useMemo(() => {
    const issues: string[] = [];
    const warnings: string[] = [];
    const info: string[] = [];

    // CPU - Motherboard compatibility
    if (selected.cpu && selected.motherboard) {
      if (selected.cpu.compatibility.socket !== selected.motherboard.compatibility.socket) {
        issues.push(
          `⚠️ Incompatible: El procesador usa socket ${selected.cpu.compatibility.socket} pero la placa base usa ${selected.motherboard.compatibility.socket}`
        );
      } else {
        info.push(
          `✅ El procesador y la placa base son compatibles (Socket ${selected.cpu.compatibility.socket})`
        );
      }

      // Chipset check
      if (selected.cpu.compatibility.chipset && selected.motherboard.compatibility.chipset) {
        const hasCompatibleChipset = selected.cpu.compatibility.chipset.some(chip =>
          selected.motherboard!.compatibility.chipset?.includes(chip)
        );
        if (!hasCompatibleChipset) {
          warnings.push(
            `⚠️ Advertencia: Los chipsets pueden no ser óptimos para este procesador`
          );
        }
      }
    }

    // RAM - Motherboard compatibility
    if (selected.ram && selected.motherboard) {
      if (selected.ram.compatibility.ramType !== selected.motherboard.compatibility.ramType) {
        issues.push(
          `⚠️ Incompatible: La RAM es ${selected.ram.compatibility.ramType} pero la placa base soporta ${selected.motherboard.compatibility.ramType}`
        );
      } else {
        info.push(`✅ La memoria RAM es compatible (${selected.ram.compatibility.ramType})`);
      }
    }

    // GPU - PSU compatibility
    if (selected.gpu && selected.psu) {
      const requiredWattage = selected.gpu.compatibility.wattage || 0;
      const psuWattage = selected.psu.compatibility.wattage || 0;

      if (psuWattage < requiredWattage) {
        issues.push(
          `⚠️ Fuente insuficiente: La GPU requiere ${requiredWattage}W mínimo, pero la fuente es de ${psuWattage}W`
        );
      } else if (psuWattage < requiredWattage + 100) {
        warnings.push(
          `⚠️ Advertencia: La fuente es suficiente pero se recomienda más margen de potencia`
        );
      } else {
        info.push(`✅ La fuente de poder es adecuada para la tarjeta gráfica`);
      }
    }

    // Calculate total power consumption
    const totalPower =
      (selected.cpu ? parseInt(selected.cpu.specs['TDP'] || '0') : 0) +
      (selected.gpu?.compatibility.wattage || 0);

    if (selected.psu && totalPower > 0) {
      const psuWattage = selected.psu.compatibility.wattage || 0;
      const recommendedWattage = totalPower * 1.3; // 30% overhead

      if (psuWattage < recommendedWattage) {
        warnings.push(
          `⚠️ Se recomienda una fuente de al menos ${Math.round(recommendedWattage)}W para el sistema completo`
        );
      } else {
        info.push(`✅ La fuente tiene capacidad suficiente para todo el sistema`);
      }
    }

    // Storage compatibility
    if (selected.storage && selected.motherboard) {
      info.push(`ℹ️ Verifica que la placa base tenga slots M.2 o SATA disponibles según el tipo de almacenamiento`);
    }

    return { issues, warnings, info };
  }, [selected]);

  const totalCost = Object.values(selected).reduce((sum, product) => sum + (product?.price || 0), 0);

  const handleClearSelection = () => {
    setSelected({});
  };

  const handleWhatsAppQuote = () => {
    const parts = Object.entries(selected)
      .filter(([_, product]) => product)
      .map(([key, product]) => `• ${product!.name} - $${product!.price.toLocaleString()}`);

    if (parts.length === 0) {
      return;
    }

    const message = encodeURIComponent(
      `Hola! Me gustaría cotizar el siguiente build:\n\n${parts.join('\n')}\n\nTotal: $${totalCost.toLocaleString()}`
    );
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => onNavigate({ type: 'home' })} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver a Productos
      </Button>

      <div className="mb-8">
        <h1 className="mb-2">Verificador de Compatibilidad</h1>
        <p className="text-gray-600">
          Selecciona los componentes para verificar que sean compatibles entre sí
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {/* CPU */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">🖥️ Procesador (CPU)</h3>
              <Select
                value={selected.cpu?.id.toString()}
                onValueChange={value =>
                  setSelected({ ...selected, cpu: cpus.find(p => p.id === Number(value)) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un procesador" />
                </SelectTrigger>
                <SelectContent>
                  {cpus.map(cpu => (
                    <SelectItem key={cpu.id} value={cpu.id.toString()}>
                      {cpu.name} - ${cpu.price}
                      {cpu.compatibility.socket && ` (${cpu.compatibility.socket})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.cpu && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">Socket: {selected.cpu.compatibility.socket}</p>
                  <p className="text-sm">TDP: {selected.cpu.specs['TDP']}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Motherboard */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">🔌 Placa Base (Motherboard)</h3>
              <Select
                value={selected.motherboard?.id.toString()}
                onValueChange={value =>
                  setSelected({
                    ...selected,
                    motherboard: motherboards.find(p => p.id === Number(value)),
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una placa base" />
                </SelectTrigger>
                <SelectContent>
                  {motherboards.map(mb => (
                    <SelectItem key={mb.id} value={mb.id.toString()}>
                      {mb.name} - ${mb.price}
                      {mb.compatibility.socket && ` (${mb.compatibility.socket})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.motherboard && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">Socket: {selected.motherboard.compatibility.socket}</p>
                  <p className="text-sm">
                    Chipset: {selected.motherboard.compatibility.chipset?.join(', ')}
                  </p>
                  <p className="text-sm">RAM: {selected.motherboard.compatibility.ramType}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* RAM */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">💾 Memoria RAM</h3>
              <Select
                value={selected.ram?.id.toString()}
                onValueChange={value =>
                  setSelected({ ...selected, ram: rams.find(p => p.id === Number(value)) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona memoria RAM" />
                </SelectTrigger>
                <SelectContent>
                  {rams.map(ram => (
                    <SelectItem key={ram.id} value={ram.id.toString()}>
                      {ram.name} - ${ram.price}
                      {ram.compatibility.ramType && ` (${ram.compatibility.ramType})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.ram && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">Tipo: {selected.ram.compatibility.ramType}</p>
                  <p className="text-sm">Capacidad: {selected.ram.specs['Capacidad']}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* GPU */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">🎮 Tarjeta Gráfica (GPU)</h3>
              <Select
                value={selected.gpu?.id.toString()}
                onValueChange={value =>
                  setSelected({ ...selected, gpu: gpus.find(p => p.id === Number(value)) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una tarjeta gráfica" />
                </SelectTrigger>
                <SelectContent>
                  {gpus.map(gpu => (
                    <SelectItem key={gpu.id} value={gpu.id.toString()}>
                      {gpu.name} - ${gpu.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.gpu && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">TDP: {selected.gpu.specs['TDP']}</p>
                  <p className="text-sm">
                    Fuente recomendada: {selected.gpu.compatibility.wattage}W+
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* PSU */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">🔋 Fuente de Poder (PSU)</h3>
              <Select
                value={selected.psu?.id.toString()}
                onValueChange={value =>
                  setSelected({ ...selected, psu: psus.find(p => p.id === Number(value)) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una fuente de poder" />
                </SelectTrigger>
                <SelectContent>
                  {psus.map(psu => (
                    <SelectItem key={psu.id} value={psu.id.toString()}>
                      {psu.name} - ${psu.price}
                      {psu.compatibility.wattage && ` (${psu.compatibility.wattage}W)`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.psu && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">Potencia: {selected.psu.compatibility.wattage}W</p>
                  <p className="text-sm">Certificación: {selected.psu.specs['Certificación']}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Storage */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">💿 Almacenamiento</h3>
              <Select
                value={selected.storage?.id.toString()}
                onValueChange={value =>
                  setSelected({ ...selected, storage: storages.find(p => p.id === Number(value)) })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona almacenamiento" />
                </SelectTrigger>
                <SelectContent>
                  {storages.map(storage => (
                    <SelectItem key={storage.id} value={storage.id.toString()}>
                      {storage.name} - ${storage.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected.storage && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm">Capacidad: {selected.storage.specs['Capacidad']}</p>
                  <p className="text-sm">Interfaz: {selected.storage.specs['Interfaz']}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h3 className="mb-6">Resumen y Compatibilidad</h3>

              {/* Compatibility Status */}
              <div className="space-y-3 mb-6">
                {compatibility.issues.map((issue, idx) => (
                  <Alert key={idx} variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{issue}</AlertDescription>
                  </Alert>
                ))}

                {compatibility.warnings.map((warning, idx) => (
                  <Alert key={idx} className="border-amber-500 text-amber-700">
                    <Info className="h-4 w-4" />
                    <AlertDescription>{warning}</AlertDescription>
                  </Alert>
                ))}

                {compatibility.info.map((info, idx) => (
                  <Alert key={idx} className="border-green-500 text-green-700">
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>{info}</AlertDescription>
                  </Alert>
                ))}

                {compatibility.issues.length === 0 &&
                  compatibility.warnings.length === 0 &&
                  compatibility.info.length === 0 && (
                    <p className="text-gray-500 text-sm text-center py-4">
                      Selecciona componentes para ver la compatibilidad
                    </p>
                  )}
              </div>

              {/* Selected Components */}
              <div className="space-y-2 mb-6">
                {Object.entries(selected).map(([key, product]) =>
                  product ? (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate">{product.name}</span>
                      <span>${product.price}</span>
                    </div>
                  ) : null
                )}
              </div>

              {Object.keys(selected).length > 0 && (
                <>
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between mb-2">
                      <span>Total</span>
                      <span className="text-blue-600">${totalCost.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button onClick={handleWhatsAppQuote} className="w-full">
                      Cotizar por WhatsApp
                    </Button>
                    <Button variant="outline" onClick={handleClearSelection} className="w-full">
                      Limpiar Selección
                    </Button>
                  </div>
                </>
              )}

              {compatibility.issues.length === 0 && Object.keys(selected).length > 3 && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    ✅ ¡Todos los componentes son compatibles!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
