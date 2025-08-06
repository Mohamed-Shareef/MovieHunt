import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
export const MovieDetails = () => {
     const [movie, setMovie] = useState({});
    const params = useParams();
    const Key = import.meta.env.VITE_API_KEY;
    const url =`https://api.themoviedb.org/3/movie/${params.id}?api_key=${Key}`;

    useEffect(()=>{ 
            async function fetchData() {
                fetch(url).then((res) => res.json())
                .then((data) =>setMovie(data));
        };
        fetchData();
    },[]);

    useEffect(() => {
        document.title = movie.original_title || "Movie Details";
    }, [movie.original_title]);

    console.log('Movie Details:', movie);
    

    return (
        <main className="container">
            <h5 className='text-danger py-2 border-bottom mb-3'>{movie.original_title}</h5>
            <div className='row'>
                <div className='col-md-4'>
                    <img src={`https://image.tmdb.org/t/p/original${movie.poster_path}`} className="img-fluid rounded" alt={movie.original_title} />
                </div>
                <div className='col-md-8'>
                    <h5 className='text-primary'>{movie.original_title}</h5>
                    <p>{movie.overview}</p>
                    {movie.genres && movie.genres.length > 0 ? (
                        <p className='d-flex gap-2'>
                            {movie.genres.map((genre) => (
                                <span key={genre.id} className='badge bg-primary'>{genre.name}</span>
                            ))}
                        </p>
                    ):("")}
                    <p><i className="bi bi-star-fill text-warning"></i> {movie.vote_average} / 10 | <i className="bi bi-person-fill"></i> {movie.popularity}</p>
                    <table className='table table-bordered w-50'>
                        <tbody>
                            <tr>
                                <th>Budget</th>
                                <td>{movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A"}</td>
                            </tr>
                            <tr>
                                <th>Revenue</th>
                                <td>{movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A"}</td>
                            </tr>
                            <tr>
                                <th>Runtime</th>
                                <td>{movie.runtime ? `${movie.runtime} minutes` : "N/A"}</td>
                            </tr>
                            <tr>
                                <th>Release Date</th>
                                <td>{movie.release_date ? new Date(movie.release_date).toLocaleDateString() : "N/A"}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p><strong>Language:</strong> {movie.original_language}</p>
                    <p><strong>Release Date:</strong> {movie.release_date}</p>
                    <p><strong>Vote Count:</strong> {movie.vote_count}</p>
                    <a className='btn btn-warning' href={`https://www.imdb.com/title/${movie.imdb_id}`} target="_blank" rel="noopener noreferrer">View in IMDB</a>
                </div>
            </div>
        </main>
    )
}

