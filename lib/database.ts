import mysql from "mysql2/promise"

// Configuração da conexão com MySQL
const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number.parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "CREvents",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}

// Pool de conexões para melhor performance
const pool = mysql.createPool(dbConfig)

// Função para executar queries
export async function executeQuery(query: string, params: any[] = []) {
  try {
    const [results] = await pool.execute(query, params)
    return results
  } catch (error) {
    console.error("Erro na query do banco:", error)
    throw error
  }
}

// Função para testar conexão
export async function testConnection() {
  try {
    const connection = await pool.getConnection()
    console.log("✅ Conexão com MySQL estabelecida com sucesso!")
    connection.release()
    return true
  } catch (error) {
    console.error("❌ Erro ao conectar com MySQL:", error)
    return false
  }
}

// Fechar pool de conexões (para cleanup)
export async function closePool() {
  await pool.end()
}

export default pool
