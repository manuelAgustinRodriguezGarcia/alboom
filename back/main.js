import "dotenv/config"
import express from "express"
import cors from "cors"
import usersRoutes from "./api/routes/users.routes.js"
import artistsRoutes from "./api/routes/artists.routes.js"
import albumsRoutes from "./api/routes/albums.routes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use(usersRoutes)
app.use(artistsRoutes)
app.use(albumsRoutes)

const port = process.env.PORT || 3333

app.listen(port, () => {
  console.log("Servidor escuchando en http://localhost:" + port)
})
