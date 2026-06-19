// Componente para mostrar la lista de envíos.
// El componente es responsable solo de renderizar datos.

import { ShipmentEntity } from '../../domain/shipments/shipment.entity';

interface ShipmentTableProps {
  shipments: ShipmentEntity[];
}

export function ShipmentTable({ shipments }: ShipmentTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Carrito</th>
          <th>Transportista</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {shipments.map((shipment) => (
          <tr key={shipment.id}>
            <td>{shipment.id}</td>
            <td>{shipment.cartId}</td>
            <td>{shipment.carrier}</td>
            <td>{shipment.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
