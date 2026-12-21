import express from 'express';
import { createRequire } from 'node:module';
import { configuration } from './src/Config/Db.js';

const require = createRequire(import.meta.url);
const sql = require('mssql/msnodesqlv8');
const app = express();
app.use(express.json());
const config = configuration;

async function conectar() {
    try {
        await sql.connect(config);

        console.log('Conectado correctamente a SQL Server');

        const resultado = await sql.query('SELECT * FROM Usuario');

        console.log(resultado.recordset);

    } catch (error) {
        console.error('Error de conexión:', error);
    }
}

conectar();

app.listen(3000, () => {
    console.log('Servidor iniciado en puerto 3000');
});