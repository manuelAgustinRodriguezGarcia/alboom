import { Link } from 'react-router'

export const ArtistCard = ({ id, name, image, country }) => {
  return (
    <article className="artists_list_item">
      <div className="artists_list_item_image">
        {image && <img src={image} alt={name} />}
      </div>
      <div className="artists_list_item_info">
        <h3 className="artists_list_item_info_name">{name}</h3>
        {country && <p className="artists_list_item_info_country">{country}</p>}
        {id && <Link className="artists_list_item_info_link" to={'/artistas/' + id}>Ver artista</Link>}
      </div>
    </article>
  )
}
