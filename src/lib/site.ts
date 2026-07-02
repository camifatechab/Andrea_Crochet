export const WHATSAPP_NUMBER = '595993309289';

export const TAGLINE = 'cada vuelta, un detalle';

export interface Variante {
  color: string;
  hex: string;
  fotos: string[];
  disponible: boolean;
}

export interface Producto {
  slug: string;
  nombre: string;
  familia: 'bolso' | 'cartera';
  precio_gs: number | null;
  descripcion: string;
  medidas: string;
  material: string;
  variantes: Variante[];
  a_pedido: boolean;
}

/** `Gs 180.000` (punto de miles) · null => precio pendiente `Gs •••.•••` */
export function formatPrecio(gs: number | null): string {
  if (gs == null) return 'Gs •••.•••';
  return 'Gs ' + gs.toLocaleString('es-PY').replace(/,/g, '.');
}

export function waLink(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

export function waProducto(nombre: string, color: string): string {
  return waLink(`¡Hola! Me interesa la ${nombre} en color ${color} 🧶 ¿Está disponible?`);
}
