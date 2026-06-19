export async function GET() {
  return Response.json({
    status: "UP",
    service: "TechNova Store API",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
}