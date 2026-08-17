import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    platform: "Bridgecore Boutique Commerce",
    version: "0.1.0-sprint0",
    timestamp: new Date().toISOString(),
  });
}
