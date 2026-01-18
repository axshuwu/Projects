import React, { useState, useEffect } from 'react';
import './App.css';
import Row from './Row';
import requests from './requests';
import axios from './axios';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from 'framer-motion';



function App() {
  const [user, setUser] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  // Search Logic
  useEffect(() => {
    if (searchQuery.length > 2) {
      async function searchData() {
        const request = await axios.get(`${requests.search}${searchQuery}`);
        setSearchResults(request.data.results);
        setShowSearch(true);
      }
      searchData();
    } else {
      setShowSearch(false);
    }
  }, [searchQuery]);

  // Handle closing modal
  const closeModal = () => setSelectedMovie(null);

  return (
    <div className="app">
      {/* --- Navbar & Search --- */}
      <div className="nav">
        <img
          className="nav__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
        <input 
          type="text" 
          className="nav__search" 
          placeholder="Search movies..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <img
          className="nav__avatar"
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="Avatar"
        />
      </div>
      <div className="app">
      <Router>
        {!user ? (
          <LoginScreen setUser={setUser} />
        ) : (
          <Routes>
            <Route path="/" element={<HomeScreen />} />
          </Routes>
        )}
      </Router>
    </div>

      {/* --- Banner (Hero Section) --- */}
      <header className="banner"
        style={{
            backgroundSize: "cover",
            backgroundImage: `url("https://image.tmdb.org/t/p/original/${searchResults[0]?.backdrop_path || "/56v2KjBlU4XaOv9rVYkJu64Msb2.jpg"}")`, 
            // Note: In a real app, you fetch a random movie for the banner. Hardcoded fallback for demo.
            backgroundPosition: "center center",
        }}
      >
        <div className="banner__contents">
            <h1 className="banner__title">Movie Explorer</h1>
            <div className="banner__buttons">
                <button className="banner__button">Play</button>
                <button className="banner__button">My List</button>
            </div>
            <h1 className="banner__description">
                Search for your favorite movies or browse the categories below.
            </h1>
        </div>
        <div className="banner--fadeBottom" />
      </header>

      {/* --- Search Results or Categories --- */}
      {showSearch ? (
         <Row title="Search Results" fetchUrl={`${requests.search}${searchQuery}`} isLargeRow onMovieClick={setSelectedMovie} />
      ) : (
        <>
          <Row title="NETFLIX ORIGINALS" fetchUrl={requests.fetchNetflixOriginals} isLargeRow onMovieClick={setSelectedMovie} />
          <Row title="Trending Now" fetchUrl={requests.fetchTrending} onMovieClick={setSelectedMovie} />
          <Row title="Top Rated" fetchUrl={requests.fetchTopRated} onMovieClick={setSelectedMovie} />
          <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} onMovieClick={setSelectedMovie} />
          <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} onMovieClick={setSelectedMovie} />
        </>
      )}

      {/* --- Movie Details Modal --- */}
      <AnimatePresence>
        {selectedMovie && (
          <motion.div 
            className="modal__backdrop"
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="modal__content"
              onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
              initial={{ y: "100vh" }}
              animate={{ y: "0" }}
              exit={{ y: "100vh" }}
            >
              <div className="modal__header" style={{
                  backgroundImage: `url(https://image.tmdb.org/t/p/original/${selectedMovie.backdrop_path})`
              }}>
                <button className="modal__close" onClick={closeModal}>X</button>
              </div>
              <div className="modal__body">
                <h2>{selectedMovie.title || selectedMovie.name}</h2>
                <p><strong>Rating:</strong> {selectedMovie.vote_average} / 10</p>
                <p><strong>Release Date:</strong> {selectedMovie.release_date || selectedMovie.first_air_date}</p>
                <p className="modal__overview">{selectedMovie.overview}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
