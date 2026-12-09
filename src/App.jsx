import { BrowserRouter, Routes, Route } from 'react-router'
import './scss/styles.scss'
import { SessionProvider } from './contexts/SessionContext'
import { Navbar } from './components/Navbar'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Perfil } from './pages/Perfil'
import { Artists } from './pages/Artists'
import { ArtistDetail } from './pages/ArtistDetail'
import { NewArtist } from './pages/NewArtist'
import { EditArtist } from './pages/EditArtist'
import { Albums } from './pages/Albums'
import { AlbumDetail } from './pages/AlbumDetail'
import { NewAlbum } from './pages/NewAlbum'
import { EditAlbum } from './pages/EditAlbum'
import { Admin } from './pages/admin/Admin'
import { AdminUsers } from './pages/admin/AdminUsers'
import { AdminUserDetail } from './pages/admin/AdminUserDetail'
import { AdminArtists } from './pages/admin/AdminArtists'
import { AdminAlbums } from './pages/admin/AdminAlbums'

export const App = () => {
  return (
    <BrowserRouter>
      <SessionProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
          <Route path="/artistas" element={<Artists />} />
          <Route path="/artistas/nuevo" element={<ProtectedRoute><NewArtist /></ProtectedRoute>} />
          <Route path="/artistas/editar/:id" element={<ProtectedRoute><EditArtist /></ProtectedRoute>} />
          <Route path="/artistas/:id" element={<ArtistDetail />} />
          <Route path="/albumes" element={<Albums />} />
          <Route path="/albumes/nuevo" element={<ProtectedRoute><NewAlbum /></ProtectedRoute>} />
          <Route path="/albumes/editar/:id" element={<ProtectedRoute><EditAlbum /></ProtectedRoute>} />
          <Route path="/albumes/:id" element={<AlbumDetail />} />
          <Route path="/admin" element={<ProtectedRoute rol={["admin"]}><Admin /></ProtectedRoute>} />
          <Route path="/admin/usuarios" element={<ProtectedRoute rol={["admin"]}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/usuarios/:id" element={<ProtectedRoute rol={["admin"]}><AdminUserDetail /></ProtectedRoute>} />
          <Route path="/admin/artistas" element={<ProtectedRoute rol={["admin"]}><AdminArtists /></ProtectedRoute>} />
          <Route path="/admin/albumes" element={<ProtectedRoute rol={["admin"]}><AdminAlbums /></ProtectedRoute>} />
        </Routes>
      </SessionProvider>
    </BrowserRouter>
  )
}
