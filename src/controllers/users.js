import { Dbconnection } from '../db/db.js'

// Obtener Usuarios.
export const getUsers = async (req, res) => {

    try {

        const [rows] = await Dbconnection.query("SELECT nombre, email, password, rol, activo, fecha_registro, BIN_TO_UUID(id_usuarios) FROM usuarios")
        res.json(rows)

    } catch (error) {

        res.status(500).json({ msg: "Error al obtener usuarios" })

    }

}

// Obtener Usuarios por Id
export const getUserById = async (req, res) => {

    try {

        const { id } = req.params

        const [rows] = await Dbconnection.query(
            "SELECT BIN_TO_UUID(id_usuarios) AS id_usuarios, nombre, email, rol, activo, fecha_registro FROM usuarios WHERE id_usuarios = UUID_TO_BIN(?)",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ msg: "Usuario No encontrado" });
        }

        res.json(rows[0])

    } catch (error) {

        res.status(500).json({ msg: "Error al obtener usuario" })

    }

}

// Crear Usuario
export const createUser = async (req, res) => {

    try {

        const { nombre, email, password } = req.body

        await Dbconnection.query("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)", [nombre, email, password])

        res.status(201).json({ msg: `Usuario ${nombre} creado correctamente` });

        res.status(201).json(rows[0])

    } catch (error) {

        res.status(500).json({ msg: "Error al crear usuario" })

    }

}

// Actualizar Campos Usuario
// Arreglar para que algunos campos sean opcionales
// Agregar en el error que campo no actualizo correctamente
export const updateUser = async (req, res) => {

    try {

        const { id } = req.params
        const { nombre, email, password, rol, activo } = req.body

        const [result] = await Dbconnection.query("UPDATE usuarios SET nombre = ?, email = ?, password = ?, rol = ?, activo = ? WHERE id_usuarios = UUID_TO_BIN(?)",
            [nombre, email, password, rol, activo, id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({ msg: `Usuario con id ${id} no encontrado` })
        }

        res.json({ msg: `Usuario ${nombre} actualizado correctamente` })

    } catch (error) {

        res.status(500).json({ msg: "Error al modificar usuario" })

    }

}

// Eliminar usuario por Id
export const deleteUser = async (req, res) => {

    try {

        const { id } = req.params

        const [result] = await Dbconnection.query("DELETE FROM usuarios WHERE id_usuarios = UUID_TO_BIN(?)", [id])

        if (result.affectedRows === 0) {
            return res.status(404).json({ msg: `Usuario con id ${id} no encontrado` })
        }

        res.json({ msg: `Usuario eliminado correctamente` })

    } catch (error) {

        res.status(500).json({ msg: "Error al eliminar usuario" })

    }
}