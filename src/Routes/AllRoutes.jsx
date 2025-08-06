import { MovieDetails, MovieList, Search } from "../pages"
import { Routes, Route } from "react-router-dom";

const AllRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<MovieList title="your guide to great movies" apiPath="movie/now_playing" queryTerm="your guide to great movies"/>}/>
        <Route path="/movies/popular" element={<MovieList title="popular movies" apiPath="movie/popular"/>}/>
        <Route path="/movies/top" element={<MovieList title="top rated movies" apiPath="movie/top_rated"/>}/>
        <Route path="/movies/upcoming" element={<MovieList title="upcoming movies" apiPath="movie/upcoming"/>}/>
        <Route path="/movies/:id" element={<MovieDetails/>}/>
        <Route path="/search" element={<Search title="Search Results" apiPath="search/movie"/>}/>
    </Routes>
  )
}

export default AllRoutes