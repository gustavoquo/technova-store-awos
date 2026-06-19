// Caso de uso para obtener todos los cupones.
// Usa la abstracción de repositorio para mantener la lógica independiente de datos.
import { CouponRepository } from '../../domain/coupons/coupon.repository';

export class GetCouponsUseCase {
  constructor(private readonly couponRepository: CouponRepository) {}

  async execute() {
    return this.couponRepository.getAll();
  }
}
