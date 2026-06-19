import { carts } from "@/src/infrastructure/data/carts.mock";
import { apiError } from "@/src/presentation/api/api-error";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const limit = Number(searchParams.get("limit") ?? 10);

  if (limit > 100) {
    return apiError(
      "INVALID_PAGINATION",
      "Los parámetros de paginación no son válidos.",
      { limit: "El límite máximo permitido es 100." },
      400
    );
  }

  return Response.json({
    data: carts,
    meta: {
      page: 1,
      limit,
      total: carts.length,
      totalPages: 1
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.customerId) {
    return apiError(
      "INVALID_CUSTOMER_ID",
      "El identificador del cliente es obligatorio.",
      { customerId: "required" },
      422
    );
  }

  if (body.customerId === "cust-001") {
    return apiError(
      "ACTIVE_CART_ALREADY_EXISTS",
      "El cliente ya tiene un carrito activo.",
      { customerId: body.customerId },
      409
    );
  }

  return Response.json(
    {
      id: "cart-002",
      customerId: body.customerId,
      status: "active",
      couponCode: null,
      subtotal: 0,
      discountTotal: 0,
      grandTotal: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      items: []
    },
    { status: 201 }
  );
}