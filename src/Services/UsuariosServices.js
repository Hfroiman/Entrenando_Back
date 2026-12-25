import { conectar } from "../Config/Db.js";

export async function ObtenerUsuarios() {
    const sql = await conectar();
    const resultado = await sql.query("SELECT * FROM Usuarios");
    console.log(resultado.recordset);
    return resultado.recordset;
}

export async function LoginUsuarios(email) {
    const sql = await conectar();
    const resultado = await sql.query("SELECT * from Usuarios WHERE Email='"+email+"'");
    console.log("Resultado de login: " + resultado.recordset[0].Nombre);
    return resultado.recordset;
}