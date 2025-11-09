import Search from "./components/SearchBar";
import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";

export default function App() {
  const [movieName, setMovieName] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);   
  const [error, setError] = useState(null);

  useEffect(() => {
    if (movieName.trim() === "") return; 

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?s=${movieName}&apikey=518940cd`
        );
        const result = await response.json();

        if (result.Response === "True") {
          setData(result.Search);  
          setError(null);
        } else {
          setError(result.Error);
          setData([]);          
        }
      } catch (error) {
        setError("Failed to fetch data");
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [movieName]);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Movie Search</h1>

      <Search query={movieName} setQuery={setMovieName} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gap: "10px",
          gridTemplateColumns: "repeat(auto-fill, 200px)",
          padding: "20px",
        }}
      >
        {data.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
