// Utilidades HTTP compartidas para la aplicación.
// Contiene funciones que pueden ser usadas por la UI y la API sin mezclar responsabilidades.

export async function fetchJson(url: string) {
  const response = await fetch(url);
  return response.json();
}
