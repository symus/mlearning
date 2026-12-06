import { db } from "@/lib/db";

// Health check for the hosting platform (Render's healthCheckPath): 200 when the app can reach its database.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
    return Response.json({ status: "UP" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ status: "DOWN" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
