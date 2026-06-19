// Entidad de dominio para envíos.
// Describe los atributos básicos de un despacho de pedido.

export interface ShipmentEntity {
  id: string;
  cartId: string;
  carrier: string;
  trackingNumber: string;
  status: 'pending' | 'shipped' | 'delivered';
  shippedAt?: string;
  createdAt: string;
}
