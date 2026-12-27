import React from 'react'
import HeroSection from '../HeroSection/HeroSection'
import '../HeroSection/HeroSection.css'
import CategorySection from '../CategorySection/CategorySection';
import '../CategorySection/CategorySection.css';
import FeaturedProducts from '../ProductSection/ProductSection';
import '../ProductSection/ProductSection.css';
// import Footer from '../Footer/Footer';
const Home = () => {

      

    return (
        <>
            <HeroSection />
            <CategorySection />
            <FeaturedProducts />
            {/* <Footer/> */}
        </>
    )
}

export default Home
