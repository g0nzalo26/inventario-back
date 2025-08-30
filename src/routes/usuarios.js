import { Router } from 'express'
import { createUser, getUserById, getUsers, updateUser, deleteUser } from '../controllers/users.js'

const router = Router()

router.get("/", getUsers)

router.get("/:id", getUserById )

router.post("/", createUser)

router.put("/:id", updateUser)

router.delete("/:id", deleteUser)

export default router


