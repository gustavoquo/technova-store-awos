// Entidad de dominio para cupones.
// Contiene la forma y los campos que usa la lógica de negocio.

export interface CouponEntity {
  id: string;
  code: string;
  description: string;
  discountPercentage: number;
  expiresAt: string;
  createdAt: string;
}
