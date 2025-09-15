import { NextResponse } from "next/server"
import { testConnection } from "@/lib/database"

// GET - Verificar saúde da aplicação e conexão com banco
export async function GET() {
  try {
    const isConnected = await testConnection()

    return NextResponse.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: isConnected ? "connected" : "disconnected",
      version: "1.0.0",
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        timestamp: new Date().toISOString(),
        database: "error",
        error: "Falha na verificação de saúde",
      },
      { status: 500 },
    )
  }
}
