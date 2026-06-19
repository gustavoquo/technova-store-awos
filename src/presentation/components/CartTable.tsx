// Componente para mostrar la lista de carritos.
// Solo resuelve la presentación en pantalla y recibe datos como props.

import { CartEntity } from '../../domain/carts/cart.entity';

interface CartTableProps {
  carts: CartEntity[];
}

export function CartTable({ carts }: CartTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Items</th>
          <th>Creado</th>
        </tr>
      </thead>
      <tbody>
        {carts.map((cart) => (
          <tr key={cart.id}>
            <td>{cart.id}</td>
            <td>{cart.items.length}</td>
            <td>{cart.createdAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
