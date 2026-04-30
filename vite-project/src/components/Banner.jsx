import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import './Banner.css'

// Banner receives bannerMovies array from Api.jsx as a prop
const Banner = ({ bannerMovies }) => {
    return (
        <Carousel className="netflix-carousel" interval={4000} fade>

            {bannerMovies.map((data, index) => (
                <Carousel.Item key={index}>

                    {/* Background image is set inline because it comes from JS variable */}
                    <div
                        className="banner-slide"
                        style={{ backgroundImage: `url(${data.Poster})` }}
                    >
                        {/* Dark overlay with text and buttons */}
                        <div className="banner-overlay">

                            <p className="banner-label">🎬 FEATURED FILM</p>
                            <h1 className="banner-title">{data.Title}</h1>
                            <p className="banner-year">{data.Year}</p>

                            <div className="banner-buttons">
                                <Button className="play-btn">▶ Play</Button>
                                <Button className="info-btn">ⓘ More Info</Button>
                            </div>

                        </div>
                    </div>

                </Carousel.Item>
            ))}

        </Carousel>
    )
}

export default Banner
