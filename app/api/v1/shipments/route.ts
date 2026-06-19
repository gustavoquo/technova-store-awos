import { shipments } from "@/src/infrastructure/data/shipments.mock";
import { apiError } from "@/src/presentation/api/api-error";

const validStatus = ["pending", "preparing", "shipped", "delivered", "returned", "cancelled"];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  if (status && !validStatus.includes(status)) {
    return apiError(
      "INVALID_FILTER",
      "El filtro status no es válido para shipments.",
      { status },
      400
    );
  }

  const filtered = status
    ? shipments.filter((shipment) => shipment.status === status)
    : shipments;

  return Response.json({
    data: filtered,
    meta: {
      page: 1,
      limit: 10,
      total: filtered.length,
      totalPages: 1
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.purchaseRef || !body.customerId || !body.addressId) {
    return apiError(
      "INVALID_SHIPMENT_DATA",
      "Los campos purchaseRef, customerId y addressId son obligatorios.",
      {
        required: ["purchaseRef", "customerId", "addressId"]
      },
      422
    );
  }

  if (body.purchaseRef === "PUR-2026-0001") {
    return apiError(
      "SHIPMENT_ALREADY_EXISTS",
      "Ya existe un envío para esta referencia de compra.",
      { purchaseRef: body.purchaseRef },
      409
    );
  }

  return Response.json(
    {
      id: "ship-002",
      purchaseRef: body.purchaseRef,
      customerId: body.customerId,
      addressId: body.addressId,
      carrier: null,
      trackingNumber: null,
      status: "pending",
      estimatedDeliveryDate: body.estimatedDeliveryDate ?? null,
      createdAt: new Date().toISOString()
    },
    { status: 201 }
  );
}