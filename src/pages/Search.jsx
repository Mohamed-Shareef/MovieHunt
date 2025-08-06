import { use, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../components';
import useFetch from '../hooks/useFetch';
export const Search = ({apiPath}) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get('q');
  const {data} = useFetch(apiPath, queryTerm);

  useEffect(() => {
    document.title = `Search Results for "${queryTerm}"`;
  }, [queryTerm]);

  return (
    <main className="container">
      <h5 className="text-danger py-2">Search Results for "{queryTerm}"</h5>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py2">
              {data.map((movie) => {
                return <Card key={movie.id} movie={movie} />
              })}
            </div>
    </main>  )
}