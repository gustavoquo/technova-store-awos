// Implementación en memoria del repositorio de cupones.
// Permite sustituir por una implementación real más adelante.
import { CouponEntity } from '../../domain/coupons/coupon.entity';
import { CouponRepository } from '../../domain/coupons/coupon.repository';
import { couponsMock } from '../data/coupons.mock';

export class InMemoryCouponRepository implements CouponRepository {
  private coupons = [...couponsMock];

  async getAll(): Promise<CouponEntity[]> {
    return this.coupons;
  }

  async create(coupon: CouponEntity): Promise<CouponEntity> {
    this.coupons.push(coupon);
    return coupon;
  }

  async getByCode(code: string): Promise<CouponEntity | null> {
    return this.coupons.find((coupon) => coupon.code === code) ?? null;
  }
}
