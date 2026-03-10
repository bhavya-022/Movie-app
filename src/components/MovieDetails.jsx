import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState("");

  const API_KEY = "beb764eedfe7d0204c9342b9cb7d8f2f";

  useEffect(()=>{
    getMovie();
    getTrailer();
  },[]);

  const getMovie = async () => {

    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
    );

    const data = await res.json();

    setMovie(data);
  };

  const getTrailer = async () => {

    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`
    );

    const data = await res.json();

    const trailerVideo = data.results.find(
      (video)=>video.type==="Trailer"
    );

    if(trailerVideo){
      setTrailer(trailerVideo.key);
    }

  };

  if(!movie){
    return <h2>Loading...</h2>
  }

  return(

    <div className="details">

      <h1>{movie.title}</h1>

      <img
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      />

      <p>⭐ Rating: {movie.vote_average}</p>

      <p>{movie.overview}</p>

      {trailer && (

        <iframe
        width="700"
        height="400"
        src={`https://www.youtube.com/embed/${trailer}`}
        allowFullScreen
        ></iframe>

      )}

    </div>

  )

}

export default MovieDetails;