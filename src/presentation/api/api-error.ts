export type ApiError = {
  code: string;
  message: string;
  details: Record<string, unknown>;
};

export function apiError(
  code: string,
  message: string,
  details: Record<string, unknown> = {},
  status: number = 400
) {
  return Response.json(
    { code, message, details },
    { status }
  );
}