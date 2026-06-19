// Interfaz de repositorio para la capa de dominio de carritos.
// Define operaciones específicas de persistencia sin atarse a implementaciones concretas.
import { CartEntity } from './cart.entity';

export interface CartRepository {
  getAll(): Promise<CartEntity[]>;
  getById(id: string): Promise<CartEntity | null>;
  create(cart: CartEntity): Promise<CartEntity>;
  update(cart: CartEntity): Promise<CartEntity>;
}
