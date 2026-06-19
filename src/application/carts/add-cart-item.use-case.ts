// Caso de uso para agregar un elemento al carrito.
// Añade un item respetando la lógica de aplicación sin incluir detalles de persistencia.
import { CartRepository } from '../../domain/carts/cart.repository';
import { CartItemEntity } from '../../domain/carts/cart-item.entity';

export class AddCartItemUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(cartId: string, item: CartItemEntity) {
    const cart = await this.cartRepository.getById(cartId);
    if (!cart) {
      return null;
    }
    return this.cartRepository.update({
      ...cart,
      items: [...cart.items, item],
      updatedAt: new Date().toISOString(),
    });
  }
}
