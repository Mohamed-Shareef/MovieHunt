import { useEffect, useState } from 'react';

export const useFetch = (apiPath, queryTerm="") => {
    const [data, setData] =useState([]);
    const Key = import.meta.env.VITE_API_KEY;

    const url =`https://api.themoviedb.org/3/${apiPath}?api_key=${Key}&query=${queryTerm}`;

    useEffect(()=>{ 
            async function fetchData() {
                fetch(url).then((res) => res.json())
                .then((data) =>setData(data.results || []));
        };
        fetchData();
    },[url]);

    return {data};


}

export default useFetch