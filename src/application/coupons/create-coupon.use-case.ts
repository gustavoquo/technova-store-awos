// Caso de uso para crear un nuevo cupón.
// Permite crear cupones a través de la abstracción de repositorio.
import { CouponEntity } from '../../domain/coupons/coupon.entity';
import { CouponRepository } from '../../domain/coupons/coupon.repository';

export class CreateCouponUseCase {
  constructor(private readonly couponRepository: CouponRepository) {}

  async execute(coupon: CouponEntity) {
    return this.couponRepository.create(coupon);
  }
}
