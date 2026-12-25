import { ObtenerUsuarios, LoginUsuarios } from "../Services/UsuariosServices.js";

export async function ListarUsuarios(req, res) {
    try {
        const usuarios = await ObtenerUsuarios();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({Mensaje:"Error al obtener el usuario"});
    }
}

export async function Login(req, res) {
    try {
        const email = req.body.Email;
        const usuarios = await LoginUsuarios(email);
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({Mensaje:"Error al obtener el usuario"});
    }
}