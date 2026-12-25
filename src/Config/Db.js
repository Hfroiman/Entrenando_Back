import sql from 'mssql/msnodesqlv8.js';
import dotenv from 'dotenv';

export async function conectar() {
    try {
        await sql.connect(config);
        console.log('Conectado a SQL Server');
        return sql;

    } catch (error) {
        console.error('Error de conexión:', error);
        throw error;
    }
}
export const config = {
    server: 'localhost\\SQLEXPRESS',
    database: 'Entrenamiento',
    options: {
        trustedConnection: true,
        trustServerCertificate: true
    },
    driver: 'msnodesqlv8'
};


export default sql;