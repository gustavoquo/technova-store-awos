// Componente de navegación principal para la UI.
// Muestra enlaces a las secciones de la mini tienda.

import Link from 'next/link';

export function Navbar() {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
      <Link href="/carts" style={{ marginRight: '1rem' }}>
        Carritos
      </Link>
      <Link href="/shipments" style={{ marginRight: '1rem' }}>
        Envíos
      </Link>
      <Link href="/coupons">Cupones</Link>
    </nav>
  );
}
