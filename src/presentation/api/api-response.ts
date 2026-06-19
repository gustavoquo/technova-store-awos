// Funciones helper para respuestas JSON de la API.
// Centraliza el formato de respuesta estándar para todos los endpoints.

export function apiResponse(data: unknown) {
  return new Response(JSON.stringify({ data }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function apiCreated(data: unknown) {
  return new Response(JSON.stringify({ data }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}
