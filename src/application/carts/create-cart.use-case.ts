// Caso de uso para crear un nuevo carrito.
// Encapsula la creación y delega la persistencia al repositorio.
import { CartEntity } from '../../domain/carts/cart.entity';
import { CartRepository } from '../../domain/carts/cart.repository';

export class CreateCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(cart: CartEntity) {
    return this.cartRepository.create(cart);
  }
}
