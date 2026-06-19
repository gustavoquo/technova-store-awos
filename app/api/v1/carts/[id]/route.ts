import { carts } from "@/src/infrastructure/data/carts.mock";
import { apiError } from "@/src/presentation/api/api-error";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const cart = carts.find((c) => c.id === id);

  if (!cart) {
    return apiError(
      "CART_NOT_FOUND",
      "No se encontró el carrito solicitado.",
      { id },
      404
    );
  }

  return Response.json(cart);
}