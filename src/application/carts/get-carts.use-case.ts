// Caso de uso para obtener todos los carritos.
// La lógica de aplicación depende de la interfaz de repositorio del dominio.
import { CartRepository } from '../../domain/carts/cart.repository';

export class GetCartsUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute() {
    return this.cartRepository.getAll();
  }
}
