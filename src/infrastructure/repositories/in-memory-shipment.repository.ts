// Implementación en memoria del repositorio de envíos.
// Respeta la interfaz del dominio y mantiene la inyección de dependencias.
import { ShipmentEntity } from '../../domain/shipments/shipment.entity';
import { ShipmentRepository } from '../../domain/shipments/shipment.repository';
import { shipmentsMock } from '../data/shipments.mock';

export class InMemoryShipmentRepository implements ShipmentRepository {
  private shipments = [...shipmentsMock];

  async getAll(): Promise<ShipmentEntity[]> {
    return this.shipments;
  }

  async create(shipment: ShipmentEntity): Promise<ShipmentEntity> {
    this.shipments.push(shipment);
    return shipment;
  }
}
