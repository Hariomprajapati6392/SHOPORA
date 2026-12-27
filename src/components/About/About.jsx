
import React,{useEffect} from 'react'
import { Link } from 'react-router'
import {ShoppingBag,Truck,ShieldCheck,Headset,Heart,Sparkles,Award, ArrowRight} from 'lucide-react'

import './About.css'

const About = () => {

     useEffect(() => {
            window.scrollTo({
              top: 0,
              behavior: "instant"
            })
          }, [])

          
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">

        <div className="about-hero-content">
          <span className="about-subtitle">WELCOME TO SHOPORA</span>

          <h1>
            About <span>Shopora</span>
          </h1>

          <h3>Your Style, Our Passion.</h3>

          <p>
            At Shopora, we believe fashion is more than just clothing.
            It's a way to express yourself. Explore the latest trends,
            discover your style and enjoy a shopping experience
            that makes you feel confident.
          </p>

          <Link to="/Men" className="about-btn">
            Explore Collections <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Fashion shopping collection"
          />
        </div>

      </section>


      {/* Our Story Section */}
      <section className="our-story">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern fashion store"
          />
        </div>

        <div className="story-content">

          <span className="section-label">OUR STORY</span>

          <h2>
            A Fashion Brand <span>Built for You</span>
          </h2>

          <p>
            Shopora is your destination for discovering fashion
            that matches your personality. We bring together
            stylish collections for men, women and kids,
            along with accessories for every occasion.
          </p>

          <p>
            Our goal is to make fashion accessible, enjoyable
            and convenient. From everyday essentials to
            special occasion styles, we want you to find
            something that feels truly yours.
          </p>

          <Link to="/Women" className="story-link">
            Discover Our Collections <ArrowRight size={17} />
          </Link>

        </div>

      </section>


      {/* Mission and Vision */}
      <section className="mission-section">

        <div className="mission-card">
          <div className="mission-icon">
            <Sparkles />
          </div>

          <h2>Our Mission</h2>

          <p>
            To make fashion accessible to everyone by offering
            stylish collections, quality products and a smooth
            shopping experience.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">
            <Heart />
          </div>

          <h2>Our Vision</h2>

          <p>
            To become a trusted fashion destination where
            everyone can discover their style and shop
            with confidence.
          </p>
        </div>

      </section>


      {/* Why Choose Us */}
      <section className="why-shopora">

        <div className="why-heading">
          <span className="section-label">WHY CHOOSE US</span>

          <h2>
            What Makes <span>Shopora Special?</span>
          </h2>

          <p>
            We focus on making your shopping experience
            simple, enjoyable and memorable.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">
              <ShoppingBag />
            </div>
            <h3>Trendy Collections</h3>
            <p>
              Discover fashionable collections for every
              style, mood and occasion.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Award />
            </div>
            <h3>Quality Products</h3>
            <p>
              Find products selected with attention
              to style, comfort and quality.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Truck />
            </div>
            <h3>Easy Shopping</h3>
            <p>
              Enjoy a simple shopping journey from
              browsing products to placing orders.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck />
            </div>
            <h3>Secure Experience</h3>
            <p>
              We aim to provide a safe and reliable
              shopping experience.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Headset />
            </div>
            <h3>Customer Support</h3>
            <p>
              We're here to help you with your
              questions and shopping concerns.
            </p>
          </div>

        </div>

      </section>


      {/* Fashion Banner */}
      <section className="about-banner">

        <div>
          <span>EXPRESS YOURSELF WITH SHOPORA</span>

          <h2>
            Fashion That <br />
            Speaks <span>Your Style.</span>
          </h2>

          <p>
            Discover new trends and find your perfect look.
            Your next favorite style is waiting for you.
          </p>

          <Link to="/Men" className="about-btn">
            Start Shopping <ArrowRight size={18} />
          </Link>
        </div>

      </section>


      {/* Bottom CTA */}
      <section className="about-cta">

        <h2>Be a Part of Shopora!</h2>

        <p>
          Explore our collections and find styles
          that represent who you are.
        </p>

        <Link to="/Contact" className="cta-btn">
          Contact Us <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  )
}

export default About
