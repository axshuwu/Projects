import React, { useState, useEffect } from "react";
import "./Banner.css";
import axios from "./axios";
import requests from "./requests";

function Banner() {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      // Randomly pick a movie
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ]
      );
      return request;
    }
    fetchData();
  }, []);

  function truncate(string, n) {
    return string?.length > n ? string.substr(0, n - 1) + "..." : string;
  }

  return (
    <header
      className="banner"
      style={{
        backgroundSize: "cover",
        // The Dual Gradient: Vertical fade at bottom, Horizontal fade from left
        backgroundImage: `linear-gradient(to right, #000 30%, transparent 90%), url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "center center",
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        
        {/* Metadata Row */}
        <div className="banner__meta">
            <span className="banner__metaItem">2024</span>
            <span className="banner__metaDivider">|</span>
            <span className="banner__metaItem">16+</span>
            <span className="banner__metaDivider">|</span>
            <span className="banner__metaItem">4 Seasons</span>
        </div>

        <h1 className="banner__description">
          {truncate(movie?.overview, 200)}
        </h1>

        <div className="banner__buttons">
          <button className="banner__button banner__button--play">
             ▶ Start watching
          </button>
          <button className="banner__button banner__button--list">
             Play trailer
          </button>
        </div>
      </div>
    </header>
  );
}

export default Banner;