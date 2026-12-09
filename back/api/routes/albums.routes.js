import { Router } from "express"
import * as albumsController from "../controllers/albums.controller.js"
import { validateAlbum } from "../../middlewares/albums.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"

const router = Router()

router.get("/api/albums", albumsController.getAlbums)
router.get("/api/albums/:id", albumsController.getAlbumById)
router.post("/api/albums", validateToken, validateRol(["user", "admin"]), validateAlbum, albumsController.saveAlbum)
router.patch("/api/albums/:id", validateToken, validateRol(["user", "admin"]), validateAlbum, albumsController.updateAlbum)
router.delete("/api/albums/:id", validateToken, validateRol(["user", "admin"]), albumsController.deleteAlbum)
router.get("/api/artists/:id/albums", albumsController.getAlbumsByArtist)

export default router
