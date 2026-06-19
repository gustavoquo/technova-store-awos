import { carts } from "@/src/infrastructure/data/carts.mock";
import { apiError } from "@/src/presentation/api/api-error";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const cart = carts.find((c) => c.id === id);

  if (!cart) {
    return apiError(
      "CART_NOT_FOUND",
      "No se encontró el carrito solicitado.",
      { id },
      404
    );
  }

  const body = await request.json();

  if (!body.productId || body.quantity === undefined) {
    return apiError(
      "INVALID_ITEM_DATA",
      "productId y quantity son obligatorios.",
      {
        required: ["productId", "quantity"]
      },
      422
    );
  }

  if (body.quantity <= 0) {
    return apiError(
      "INVALID_QUANTITY",
      "La cantidad debe ser mayor a cero.",
      {
        quantity: body.quantity
      },
      422
    );
  }

  const existingItem = cart.items.find(
    (item) => item.productId === body.productId
  );

  if (existingItem) {
    return apiError(
      "PRODUCT_ALREADY_EXISTS_IN_CART",
      "El producto ya existe en el carrito.",
      {
        productId: body.productId
      },
      409
    );
  }

  return Response.json(
    {
      id: "item-002",
      cartId: id,
      productId: body.productId,
      quantity: body.quantity,
      message: "Producto agregado correctamente."
    },
    { status: 201 }
  );
}