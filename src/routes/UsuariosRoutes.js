import express from 'express'
import { ListarUsuarios, Login } from '../Controllers/UsuariosControllers.js'

const router = express.Router();

router.get("/", ListarUsuarios);

router.post("/", Login);

export default router;