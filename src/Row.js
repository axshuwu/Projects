import React, { useState, useEffect } from 'react';
import axios from './axios';
import './Row.css';
import { motion } from "framer-motion"; // For Animations

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow, onMovieClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row__posters">
        {movies.map(movie => (
          ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
            <motion.img
              key={movie.id}
              onClick={() => onMovieClick(movie)} // Trigger the modal in App.js
              className={`row__poster ${isLargeRow && "row__posterLarge"}`}
              src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
              alt={movie.name}
              whileHover={{ scale: 1.1 }} // Netflix Hover Animation
              transition={{ type: "spring", stiffness: 300 }}
            />
          )
        ))}
      </div>
    </div>
  );
}


export default Row;