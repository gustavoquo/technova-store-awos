// Caso de uso para aplicar un cupón a un carrito.
// La lógica de aplicación está separada de la persistencia concreta.
import { CartRepository } from '../../domain/carts/cart.repository';
import { CouponRepository } from '../../domain/coupons/coupon.repository';

export class ApplyCouponToCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly couponRepository: CouponRepository,
  ) {}

  async execute(cartId: string, couponCode: string) {
    const cart = await this.cartRepository.getById(cartId);
    if (!cart) {
      return null;
    }
    const coupon = await this.couponRepository.getByCode(couponCode);
    if (!coupon) {
      return null;
    }
    return this.cartRepository.update({
      ...cart,
      couponId: coupon.id,
      updatedAt: new Date().toISOString(),
    });
  }
}
