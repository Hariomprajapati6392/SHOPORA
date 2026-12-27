import React,{ useState, useEffect } from 'react'
import { Link } from 'react-router';
import {ChevronRight,ChevronLeft,MoveRight} from "lucide-react"


const slides = [
  {
    image:"https://plus.unsplash.com/premium_photo-1683133261283-78fe47339160?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    //image:"https://plus.unsplash.com/premium_photo-1681829356383-465d84e6f72a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    title: "Redefine Your",
    highlight: "Style",
    desc: "Discover the latest fashion trends and express your unique personality.",
    tag: "NEW ARRIVALS"
  },  
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
    title: "Fashion That",
    highlight: "Inspires",
    desc: "Find your perfect look with styles made for every moment.",
    tag: "TRENDING NOW"
  },
  {
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200",
    title: "Your Style,",
    highlight: "Your Story",
    desc: "Explore timeless collections and make every outfit unforgettable.",
    tag: "EXCLUSIVE COLLECTION"
  }
];


const HeroSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);



  const nextImage = () => {
    setIndex(prev => (prev + 1) % slides.length);
  };

  const prevImage = () => {
    setIndex(prev => (prev - 1 + slides.length) % slides.length);
  };


  return (
    <div>
       <div className="hero-section">

      <div className="hero-slider">

        {/* Hero Image */}
        <img
          key={index}
          src={slides[index].image}
          alt={slides[index].title}
          className="hero-image"
        />

        {/* Dark Overlay */}
        <div className="hero-overlay"></div>

        {/* Hero Content */}
        <div className="hero-content">

          <span className="collection-tag">
            {slides[index].tag}
          </span>

          <h1 className="hero-title">
            {slides[index].title}
            <br />
            <span>{slides[index].highlight}</span>
          </h1>

          <p className="hero-description">
            {slides[index].desc}
          </p>

          <Link to="/Accessories" style={{textDecoration:"none"}}>
           <button className="hero-btn">
            Shop Now <MoveRight size={20}/>
          </button>
          </Link>

         

        </div>

        {/* Previous Button */}
        <button
        type="button"
          className="slider-btn prev-btn"
          onClick={prevImage}
          aria-label="Previous slide"
        >
         <ChevronLeft />
        </button>

        {/* Next Button */}
        <button
          className="slider-btn next-btn"
          onClick={nextImage}
          aria-label="Next slide"
        >
         <ChevronRight />
        </button>

        {/* Slide Indicators */}
        <div className="slider-indicators">
          {slides.map((slide, idx) => (
            <button
            type="button"
              key={idx}
              className={index === idx ? "indicator active" : "indicator"}
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
      <div className="category-heading">

        <p className="category-subtitle">
         DISCOVER YOUR STYLE
        </p>

        <h2 className="category-title">
          Explore Our Collections
        </h2>

        <p className="category-description">
          From everyday essentials to standout looks, find styles that define you.
        </p>

      </div>
    </div>
    
    </div>
  )
}

export default HeroSection
