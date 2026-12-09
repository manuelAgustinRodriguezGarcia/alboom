import { Router } from "express"
import * as artistsController from "../controllers/artists.controller.js"
import { validateArtist } from "../../middlewares/artists.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"

const router = Router()

router.get("/api/artists", artistsController.getArtists)
router.get("/api/artists/:id", artistsController.getArtistById)
router.post("/api/artists", validateToken, validateRol(["user", "admin"]), validateArtist, artistsController.saveArtist)
router.patch("/api/artists/:id", validateToken, validateRol(["user", "admin"]), validateArtist, artistsController.updateArtist)
router.delete("/api/artists/:id", validateToken, validateRol(["user", "admin"]), artistsController.deleteArtist)

export default router
