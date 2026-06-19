// Entidad de dominio para un elemento dentro de un carrito.
// Representa el contrato de datos de un item agregado al carrito.

export interface CartItemEntity {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  price: number;
}
