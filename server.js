import express from 'express';
import UsuariosRouter from './src/routes/UsuariosRoutes.js';


const app = express();
app.use(express.json());

app.use("/Usuarios", UsuariosRouter)

app.listen(3000, () => {console.log('Servidor iniciado en puerto 3000');});