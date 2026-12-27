import React from 'react'
import { Link } from 'react-router'
import { MoveRight } from 'lucide-react'

const categories = [
  {
    title: "Women",
    path:"/Women",
    description: "Everyday essentials & modern fits",
    image: "https://plus.unsplash.com/premium_photo-1683141360218-3f345d52ca73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    title: "Men",
     path:"/Men",
    description: "Classic styles for every occasion",
    image: "https://images.unsplash.com/photo-1708946703070-fdf462498742?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    title: "Kids",
     path:"/Kids",
    description: "Comfortable styles for little ones",
//  image: "https://images.squarespace-cdn.com/content/v1/67add02514852560b0481753/1739444275255-ZQ4CBO5MRPAY18O3H703/230619_Morley_Kids_SS24_SHOT_10_914.jpg"
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVm9OG6w1p45DS6WKEKg3ywt0EksOeGznwl8J1-_s_pw&s=10"
  },
  {
    title: "Accessories",
     path:"/Accessories",
    description: "Complete your everyday look",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200"
  }
]

const CategorySection = () => {
  return (
    <section className="category-section">

      <div className="category-grid">

        {categories.map((item, index) => (
          <div className="category-card" key={index}>

            <Link to={item.path} className="category-link">

              <img src={item.image} alt={item.title} />

              <div className="category-content">

                <h3>{item.title}</h3>

                <div className="category-info">
                  <p>{item.description}</p>

                  <span className="category-arrow">
                    <MoveRight size={17} />
                  </span>
                </div>

              </div>

            </Link>

          </div>
        ))}

      </div>

    </section>
  )
}

export default CategorySection

