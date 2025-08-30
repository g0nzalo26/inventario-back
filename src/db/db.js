import mysql from 'mysql2/promise'

const config = {
    host: 'localhost',
    user: 'root',
    password: '62011539',
    port: 3306,
    database: 'inventario_app',
}

export const Dbconnection = await mysql.createConnection(config)

