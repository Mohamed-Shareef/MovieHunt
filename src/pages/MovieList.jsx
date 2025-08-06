import { useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { Card } from "../components";
import { useFetch } from "../hooks/useFetch";
export const MovieList = ({title,apiPath}) => {
  console.log("apiPath", apiPath);
  
  const {data} = useFetch(apiPath);
  useEffect((title)=>{
    document.title = title || "Movie Hunt";
  })
  const navigator = useNavigate();
  return (
    <div>
    <main className="container">
    {title === 'your guide to great movies'? (
      <div className="bg-body tertiary p-5 border mb-4 rounded-3">
       <h5 className="text-primary">Welcome to MovieHunt</h5>
       <p className="lead">Discover movie you'll love with personalized suggestion, curated collections, and quick searchs-your guide to great movies.</p>
       <button className="btn btn-primary" onClick={() => navigator("/movies/upcoming")}>Explore Now</button>
      </div>
    ):("")}
      <h5 className="text-danger py-2">{title}</h5>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py2">
        {data.map((movie) => {
          return <Card key={movie.id} movie={movie} />
        })}
      </div>
      </main>
    </div>
  )
}

