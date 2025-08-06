import {Link} from 'react-router-dom';
export const Card = ({movie}) => {
    console.log("movie", movie);

    const imageUrl =movie.poster_path? `https://image.tmdb.org/t/p/original${movie.poster_path}` : "https://via.placeholder.com/150";
    
  return (
   <div className="card">
  <img src={imageUrl} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title text-prima text-overflow-1">{movie.original_title}</h5>
    <p className="card-text text-overflow">{movie.overview}</p>
    <div className="d-flex justify-content-between align-items-center">
    <Link to={`/movies/${movie.id}`} className="btn btn-sm btn-outline-primary stretched-link">Read More</Link>
    <small><i className="bi bi-star-fill text-warning"></i> {movie.vote_average} | {movie.vote_count} Reviews</small>
    </div>
  </div>
</div>
  )
}

