import React from 'react'
import ProductCard from '../ProductCard/ProductCard'
import { useCart } from '../Context/CartContext'

const products = [
  {
    id: 1,
    name: "Women's Casual Dress",
    category: "Women",
    price: 1499,
    oldPrice: 2142,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
  },
  {
    id: 2,
    name: "Men's Casual Shirt",
    category: "Men",
    price: 999,
    oldPrice: 3000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Footwear",
    price: 1899,
    oldPrice: 4000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 4,
    name: "Premium Handbag",
    category: "Accessories",
    price: 1299,
    oldPrice: 2500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
  },
  {
    id: 5,
    name: "Women's Fashion Top",
    category: "Women",
    price: 799,
    oldPrice: 1142,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1765796513222-1b58f1d9581f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 6,
    name: "Men's Denim Jacket",
    category: "Men",
    price: 2199,
    oldPrice: 2770,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1772985451338-6bbc32aeedf1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 7,
    name: "Stylish Wrist Watch",
    category: "Accessories",
    price: 1599,
    oldPrice: 2500,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
  },
  {
    id: 8,
    name: "Classic Sunglasses",
    category: "Accessories",
    price: 699,
    oldPrice: 1500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
  }
]

const FeaturedProducts = () => {

  const {cart, addToCart, increaseQuantity, decreaseQuantity } = useCart()


  return (
    <section className="featured-section">

      <div className="featured-heading">
        <p className="featured-subtitle">HANDPICKED FOR YOU</p>
        <h2>Featured Products</h2>
        <p className="featured-description">
          Discover our latest styles and find your perfect everyday look.
        </p>
      </div>

      <div className="product-grid">

        {products.map(item => {

          const cartItem = cart.find(
            product => product.id === item.id
          )

          return (
            <ProductCard
              key={item.id}
              product={item}
              quantity={cartItem ? cartItem.quantity : 0}
              addToCart={() => addToCart(item)}
              increaseQuantity={() => increaseQuantity(item.id)}
              decreaseQuantity={() => decreaseQuantity(item.id)}
            />
          )
        })}

      </div>

    </section>
  )
}


export default FeaturedProducts
