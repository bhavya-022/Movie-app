import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function App() {

  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);
  const [banner, setBanner] = useState(null);

  const API_KEY = "beb764eedfe7d0204c9342b9cb7d8f2f";

  useEffect(() => {
    getTrendingMovies();
  }, []);

  const getTrendingMovies = async () => {

    const res = await fetch(
      `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
    );

    const data = await res.json();

    setMovies(data.results);
    setBanner(data.results[0]);
  };

  const searchMovie = async () => {

    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movie}`
    );

    const data = await res.json();

    setMovies(data.results);
  };

  const filterLanguage = async (lang) => {

    const res = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=${lang}`
    );

    const data = await res.json();

    setMovies(data.results);
  };

  return (
    <div className="container">

      <h1 className="title">Movie Explorer</h1>

      {banner && (
        <div
          className="banner"
          style={{
            backgroundImage:
              `url(https://image.tmdb.org/t/p/original${banner.backdrop_path})`
          }}
        >
          <h2>{banner.title}</h2>
        </div>
      )}

      <div className="search-box">

        <input
          className="search-input"
          placeholder="Search movie..."
          value={movie}
          onChange={(e)=>setMovie(e.target.value)}
        />

        <button className="search-button" onClick={searchMovie}>
          Search
        </button>

      </div>

      {/* LANGUAGE FILTER */}

      <div className="filters">

        <button onClick={()=>filterLanguage("te")}>
          Telugu
        </button>

        <button onClick={()=>filterLanguage("hi")}>
          Hindi
        </button>

        <button onClick={()=>filterLanguage("en")}>
          English
        </button>

      </div>

      <div className="movies">

        {movies.map((m)=>(
          <Link
            key={m.id}
            to={`/movie/${m.id}`}
            style={{textDecoration:"none",color:"white"}}
          >

            <div className="movie-card">

              <img
                src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
              />

              <h3>{m.title}</h3>

              <p>⭐ {m.vote_average}</p>

            </div>

          </Link>
        ))}

      </div>

    </div>
  );
}

export default App;