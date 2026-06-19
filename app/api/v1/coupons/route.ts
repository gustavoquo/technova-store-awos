import { coupons } from "@/src/infrastructure/data/coupons.mock";
import { apiError } from "@/src/presentation/api/api-error";

const validSortFields = ["createdAt", "validUntil", "code", "usedCount"];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sort = searchParams.get("sort");

  if (sort && !validSortFields.includes(sort)) {
    return apiError(
      "INVALID_SORT",
      "El campo de ordenamiento no está permitido.",
      { sort },
      400
    );
  }

  return Response.json({
    data: coupons,
    meta: {
      page: 1,
      limit: 10,
      total: coupons.length,
      totalPages: 1
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.code || !body.discountType || !body.discountValue) {
    return apiError(
      "INVALID_COUPON_DATA",
      "Los campos code, discountType y discountValue son obligatorios.",
      {
        required: ["code", "discountType", "discountValue"]
      },
      422
    );
  }

  if (body.code === "TECH10") {
    return apiError(
      "COUPON_CODE_ALREADY_EXISTS",
      "Ya existe un cupón con este código.",
      { code: body.code },
      409
    );
  }

  if (body.discountType === "percentage" && body.discountValue > 80) {
    return apiError(
      "INVALID_DISCOUNT_VALUE",
      "El valor del descuento no es válido para el tipo seleccionado.",
      {
        discountType: body.discountType,
        discountValue: body.discountValue
      },
      422
    );
  }

  return Response.json(
    {
      id: "coup-002",
      code: body.code,
      description: body.description ?? null,
      discountType: body.discountType,
      discountValue: body.discountValue,
      minPurchaseAmount: body.minPurchaseAmount ?? 0,
      usageLimit: body.usageLimit ?? null,
      usedCount: 0,
      status: "active",
      validFrom: body.validFrom ?? new Date().toISOString(),
      validUntil: body.validUntil ?? "2026-12-31T23:59:59Z"
    },
    { status: 201 }
  );
}