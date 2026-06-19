// Interfaz de repositorio para la capa de dominio de envíos.
// Tipos específicos para operaciones de almacenamiento de envíos.
import { ShipmentEntity } from './shipment.entity';

export interface ShipmentRepository {
  getAll(): Promise<ShipmentEntity[]>;
  create(shipment: ShipmentEntity): Promise<ShipmentEntity>;
}
