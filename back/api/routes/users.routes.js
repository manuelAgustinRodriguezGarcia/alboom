import { Router } from "express"
import * as usersController from "../controllers/users.controller.js"
import { validateLogin, validateProfile, validateUser } from "../../middlewares/users.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"

const router = Router()

router.post("/api/users", validateUser, usersController.saveUser)
router.post("/api/login", validateLogin, usersController.loginUser)
router.get("/api/profile", validateToken, usersController.getProfile)
router.patch("/api/profile", validateToken, validateProfile, usersController.updateProfile)
router.get("/api/users", validateToken, validateRol(["admin"]), usersController.getUsers)
router.get("/api/users/:id", validateToken, validateRol(["admin"]), usersController.getUserById)
router.patch("/api/users/:id", validateToken, validateRol(["admin"]), validateProfile, usersController.updateUser)
router.delete("/api/users/:id", validateToken, validateRol(["admin"]), usersController.deleteUser)

export default router
