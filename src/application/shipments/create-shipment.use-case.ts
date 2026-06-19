// Caso de uso para crear un nuevo envío.
// Gestiona la validación ligera y delega la persistencia al repositorio.
import { ShipmentEntity } from '../../domain/shipments/shipment.entity';
import { ShipmentRepository } from '../../domain/shipments/shipment.repository';

export class CreateShipmentUseCase {
  constructor(private readonly shipmentRepository: ShipmentRepository) {}

  async execute(shipment: ShipmentEntity) {
    return this.shipmentRepository.create(shipment);
  }
}
