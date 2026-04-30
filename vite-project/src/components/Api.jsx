import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios'
import YouTube from 'react-youtube';
import './Api.css'

const Api = () => {

    const [movie, setMovie] = useState([])
    const [search, setSearch] = useState("avengers")
    const [trailerUrl, setTrailerUrl] = useState("")
    const [showModal, setShowModal] = useState(false)

    const fetchApi = async () => {
        const response = await axios.get(`https://www.omdbapi.com/?s=${search}&type=movie&page=1&apikey=d1a1a9ac`)
        setMovie(response.data.Search || [])
    }

    useEffect(() => { fetchApi() }, [])

    const handlePlay = async (title) => {
        const YOUTUBE_API_KEY = "AIzaSyDKtdOJZ69MlkbJKJ2ihRyGxVi4DaBFbAE";
        const response = await axios.get(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${title} trailer&key=${YOUTUBE_API_KEY}&type=video&maxResults=1`);
        
        setTrailerUrl(response.data.items[0].id.videoId);
        setShowModal(true);
    }

    const bannerMovies = movie.slice(0, 5) 
    const youtubeSettings = { height: '450', width: '100%', playerVars: { autoplay: 1 } }

    return (
        <div className="netflix-wrapper">

            {/* HERO BANNER */}
            {bannerMovies.length > 0 ? (
                <Carousel className="netflix-carousel" interval={4000} fade>
                    {bannerMovies.map((data, index) => (
                        <Carousel.Item key={index}>
                            <div className="banner-slide" style={{ backgroundImage: `url(${data.Poster})` }}>
                                <div className="banner-overlay">
                                    <p className="banner-label">🎬 FEATURED FILM</p>
                                    <h1 className="banner-title">{data.Title}</h1>
                                    <p className="banner-year">{data.Year}</p>
                                    <div className="banner-buttons">
                                        <Button className="play-btn" onClick={() => handlePlay(data.Title)}>▶ Play</Button>
                                    </div>
                                </div>
                            </div>
                        </Carousel.Item>
                    ))}
                </Carousel>
            ) : null}

            {/* SEARCH BAR */}
            <div className="search-section">
                <h3 className="section-title">Search Movies</h3>
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Type a movie name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' ? fetchApi() : null}
                        className="search-input"
                    />
                    <Button className="search-btn" onClick={fetchApi}>Search</Button>
                </div>
            </div>

            {/* MOVIE CARDS */}
            <div className="movie-section">
                <h3 className="section-title">Results for "{search}"</h3>
                <div className="movie-row">
                    {movie.map((data, index) => (
                        <div key={index} className="netflix-card">
                            <img src={data.Poster} alt={data.Title} className="netflix-card-img" />
                            <div className="netflix-card-info">
                                <p className="card-movie-title">{data.Title}</p>
                                <span className="card-movie-year">{data.Year}</span>
                                <Button className="card-play-btn" size="sm" onClick={() => handlePlay(data.Title)}>▶ Play</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ERROR MESSAGE (Shows if array is empty) */}
            {movie.length === 0 ? (
                <p className="no-results">No movies found. Try a different search!</p>
            ) : null}

            {/* TRAILER POPUP */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-secondary" style={{ backgroundColor: '#141414', color: 'white' }}>
                    <Modal.Title>Trailer</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-0" style={{ backgroundColor: '#141414' }}>
                    {trailerUrl ? (
                        <YouTube videoId={trailerUrl} opts={youtubeSettings} />
                    ) : null}
                </Modal.Body>
            </Modal>

        </div>
    )
}

export default Api
