import { Link } from 'react-router'

export const AlbumCard = ({ id, title, image, artist, year, genre }) => {
  const contenido = (
    <>
      <div className="albums_list_item_image">
        {image && <img src={image} alt={title} />}
      </div>
      <div className="albums_list_item_info">
        <h3 className="albums_list_item_title">{title}</h3>
        {artist && <p className="albums_list_item_artist">{artist}</p>}
        {year && <p className="albums_list_item_year">{year}</p>}
        {genre && <p className="albums_list_item_genre">{genre}</p>}
      </div>
    </>
  )

  if (id) {
    return (
      <Link className="albums_list_item" to={'/albumes/' + id}>
        {contenido}
      </Link>
    )
  }

  return (
    <article className="albums_list_item">
      {contenido}
    </article>
  )
}
