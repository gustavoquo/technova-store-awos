// Caso de uso para obtener todos los envíos.
// Se encarga de leer datos de envíos a través de la abstracción de repositorio.
import { ShipmentRepository } from '../../domain/shipments/shipment.repository';

export class GetShipmentsUseCase {
  constructor(private readonly shipmentRepository: ShipmentRepository) {}

  async execute() {
    return this.shipmentRepository.getAll();
  }
}
