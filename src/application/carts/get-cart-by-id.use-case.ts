// Caso de uso para obtener un carrito por su ID.
// Responsable de orquestar la recuperación de un carrito específico.
import { CartRepository } from '../../domain/carts/cart.repository';

export class GetCartByIdUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(id: string) {
    return this.cartRepository.getById(id);
  }
}
