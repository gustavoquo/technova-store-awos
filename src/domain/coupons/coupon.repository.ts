// Interfaz de repositorio para la capa de dominio de cupones.
// Mantiene la dependencia invertida de los casos de uso.
import { CouponEntity } from './coupon.entity';

export interface CouponRepository {
  getAll(): Promise<CouponEntity[]>;
  create(coupon: CouponEntity): Promise<CouponEntity>;
  getByCode(code: string): Promise<CouponEntity | null>;
}
