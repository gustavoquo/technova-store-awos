// Entidad de dominio para un carrito de compras.
// Define los datos inmutables y reglas ligeras del modelo de carrito.
import { CartItemEntity } from './cart-item.entity';

export interface CartEntity {
  id: string;
  items: CartItemEntity[];
  couponId?: string;
  shipmentId?: string;
  createdAt: string;
  updatedAt: string;
}
