// Implementación en memoria del repositorio de carritos.
// Esta clase cumple la interfaz del dominio y puede reemplazarse por otra implementación.
import { CartEntity } from '../../domain/carts/cart.entity';
import { CartRepository } from '../../domain/carts/cart.repository';
import { cartsMock } from '../data/carts.mock';

export class InMemoryCartRepository implements CartRepository {
  private carts = [...cartsMock];

  async getAll(): Promise<CartEntity[]> {
    return this.carts;
  }

  async getById(id: string): Promise<CartEntity | null> {
    return this.carts.find((cart) => cart.id === id) ?? null;
  }

  async create(cart: CartEntity): Promise<CartEntity> {
    this.carts.push(cart);
    return cart;
  }

  async update(cart: CartEntity): Promise<CartEntity> {
    this.carts = this.carts.map((item) => (item.id === cart.id ? cart : item));
    return cart;
  }
}
