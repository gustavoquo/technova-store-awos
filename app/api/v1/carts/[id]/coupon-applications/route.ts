import { carts } from "@/src/infrastructure/data/carts.mock";
import { coupons } from "@/src/infrastructure/data/coupons.mock";
import { apiError } from "@/src/presentation/api/api-error";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const cart = carts.find((c) => c.id === id);

  if (!cart) {
    return apiError(
      "CART_NOT_FOUND",
      "No se encontró el carrito solicitado.",
      { id },
      404
    );
  }

  if (!body.couponCode) {
    return apiError(
      "INVALID_COUPON_DATA",
      "El campo couponCode es obligatorio.",
      { couponCode: "required" },
      422
    );
  }

  const coupon = coupons.find((c) => c.code === body.couponCode);

  if (!coupon) {
    return apiError(
      "COUPON_NOT_FOUND",
      "No se encontró el cupón solicitado.",
      { couponCode: body.couponCode },
      404
    );
  }

  if (coupon.status !== "active") {
    return apiError(
      "COUPON_NOT_APPLICABLE",
      "El cupón no puede aplicarse al carrito actual.",
      { reason: "El cupón no está activo." },
      409
    );
  }

  return Response.json({
    cartId: id,
    couponCode: coupon.code,
    subtotal: cart.subtotal,
    discountTotal: cart.discountTotal,
    grandTotal: cart.grandTotal,
    message: "Cupón aplicado correctamente."
  });
}