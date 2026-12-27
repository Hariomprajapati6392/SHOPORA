import React, { useState, useEffect } from 'react'
import "./Men.css"
import ProductCard from '../ProductCard/ProductCard'
import { useCart } from '../Context/CartContext'

const menShirts = [
  {
    id: 101,
    name: "Men's Casual White Shirt",
    category: "Casual Shirt",
    price: 899,
    oldPrice: 1499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 102,
    name: "Men's Black Casual Shirt",
    category: "Casual Shirt",
    price: 999,
    oldPrice: 1699,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=700"
  },
  {
    id: 103,
    name: "Men's Checked Shirt",
    category: "Checked Shirt",
    price: 1099,
    oldPrice: 1799,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  {
    id: 104,
    name: "Men's Denim Shirt",
    category: "Denim Shirt",
    price: 1399,
    oldPrice: 2199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700"
  },
  {
    id: 105,
    name: "Men's Green Casual Shirt",
    category: "Casual Shirt",
    price: 949,
    oldPrice: 1599,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=700"
  },
  {
    id: 106,
    name: "Men's Striped Shirt",
    category: "Striped Shirt",
    price: 1249,
    oldPrice: 1999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1649503597723-6ae116bd35b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 107,
    name: "Men's Brown Formal Shirt",
    category: "Formal Shirt",
    price: 1149,
    oldPrice: 1899,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1642764873654-9eef0467b342?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 108,
    name: "Men's Premium Black Shirt",
    category: "Premium Shirt",
    price: 1599,
    oldPrice: 2499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1763610452420-71b91bc59160?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
]

const menJeans = [
  {
    id: 201,
    name: "Men's Slim Fit Blue Jeans",
    category: "Slim Fit Jeans",
    price: 1299,
    oldPrice: 1999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
  },
  {
    id: 202,
    name: "Men's Classic Black Jeans",
    category: "Regular Fit Jeans",
    price: 1199,
    oldPrice: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1715758890151-2c15d5d482aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 203,
    name: "Men's Light Blue Denim",
    category: "Denim Jeans",
    price: 1499,
    oldPrice: 2299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=700"
  },
  {
    id: 204,
    name: "Men's Relaxed Fit Jeans",
    category: "Relaxed Fit",
    price: 1399,
    oldPrice: 1999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1715532846484-1b10ddf694d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 205,
    name: "Men's Dark Blue Jeans",
    category: "Slim Fit Jeans",
    price: 1599,
    oldPrice: 2499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700"
  },
  {
    id: 206,
    name: "Men's Casual Denim Jeans",
    category: "Casual Jeans",
    price: 999,
    oldPrice: 1599,
    rating: 4.3,
    image: "https://plus.unsplash.com/premium_photo-1783411051539-45f5003ca480?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 207,
    name: "Men's Casual Denim Jeans",
    category: "Casual Jeans",
    price: 899,
    oldPrice: 2099,
    rating: 4.4,
    image: "https://plus.unsplash.com/premium_photo-1727942419228-9884a26d0eb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
]


const menShoes = [
  {
    id: 301,
    name: "Men's White Casual Sneakers",
    category: "Casual Shoes",
    price: 1499,
    oldPrice: 2299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 302,
    name: "Men's Running Sports Shoes",
    category: "Sports Shoes",
    price: 1899,
    oldPrice: 2999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 303,
    name: "Men's Black Formal Shoes",
    category: "Formal Shoes",
    price: 2199,
    oldPrice: 3499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 304,
    name: "Men's Classic White Sneakers",
    category: "Sneakers",
    price: 1699,
    oldPrice: 2499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 305,
    name: "Men's Casual Brown Loafers",
    category: "Loafers",
    price: 1799,
    oldPrice: 2799,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=700"
  },
  {
    id: 306,
    name: "Men's Black Sports Sneakers",
    category: "Sports Shoes",
    price: 1999,
    oldPrice: 3199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  },
  {
    id: 307,
    name: "Men's Premium Leather Shoes",
    category: "Formal Shoes",
    price: 2499,
    oldPrice: 3999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1653868249753-3bfacd3eba04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 308,
    name: "Men's Grey Running Shoes",
    category: "Running Shoes",
    price: 1599,
    oldPrice: 2399,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  },
  {
    id: 309,
    name: "Men's High Top Sneakers",
    category: "Sneakers",
    price: 2299,
    oldPrice: 3499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1656944227421-416b1d2186c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 310,
    name: "Men's Casual Black Shoes",
    category: "Casual Shoes",
    price: 1399,
    oldPrice: 2199,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1662411198835-c5a151d2af9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 311,
    name: "Women's White Casual Sneakers",
    category: "Casual Sneakers",
    price: 1499,
    oldPrice: 2299,
    rating: 4.7,
    image: "https://media.istockphoto.com/id/1322345747/photo/white-womens-sneakers-with-coral-inserts-hanging-on-nail-on-brown-rustic-wooden-wall-of-planks.webp?a=1&b=1&s=612x612&w=0&k=20&c=JFgaywpmVAKn0LJBjDQ7xDqXZgvW2_nz42969J3uAfc="
  },
  {
    id: 312,
    name: "Women's Stylish White Sneakers",
    category: "Fashion Sneakers",
    price: 1799,
    oldPrice: 2699,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
]


const menJackets = [
  {
    id: 501,
    name: "Men's Black Denim Jacket",
    category: "Jackets",
    price: 1799,
    oldPrice: 2499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
  },
  {
    id: 502,
    name: "Men's Brown Hoodie",
    category: "Jackets",
    price: 2999,
    oldPrice: 3999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1678354885631-2c3433f3aab4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 503,
    name: "Men's White Hoodie Jacket",
    category: "Jackets",
    price: 1999,
    oldPrice: 2799,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1738486260587-6203379c46fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 504,
    name: "Men's Blue Denim Jacket",
    category: "Jackets",
    price: 1699,
    oldPrice: 2299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600"
  },
  {
    id: 505,
    name: "Men's Winter Puffer Jacket",
    category: "Jackets",
    price: 2499,
    oldPrice: 3299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1624548140129-74786c5f1279?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 506,
    name: "Men's Grey Hoodie Jacket",
    category: "Jackets",
    price: 1499,
    oldPrice: 1999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600"
  },
  {
    id: 507,
    name: "Men's Green Utility Jacket",
    category: "Jackets",
    price: 2199,
    oldPrice: 2899,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
  },
  {
    id: 508,
    name: "Men's Black Winter Jacket",
    category: "Jackets",
    price: 2699,
    oldPrice: 3499,
    rating: 4.8,
    image: "https://plus.unsplash.com/premium_photo-1760179325525-ec3edff26677?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 509,
    name: "Men's White Hoodie",
    category: "Jackets",
    price: 1899,
    oldPrice: 2599,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 510,
    name: "Men's Stylish Casual Jacket",
    category: "Jackets",
    price: 2299,
    oldPrice: 2999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1623854156816-4c4fc355ffc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
];






const Men = () => {

  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart()


  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])



  return (
    <>
      {/* Men's Page Heading */}
      <section className="men-page-header">
        <h2 className="men-page-title">Men's Shirts</h2>

        <p className="men-page-description">
          Explore our collection of men's shirts.
        </p>
      </section>

      <div className="product-grid">
        {menShirts.map(item => {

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

      <div className="men-page-header">
        <h2 className="men-page-title">Men's Jeans</h2>
        <p className="men-page-description">
          Discover stylish and comfortable jeans for every occasion.
        </p>
      </div>
      <div className="product-grid">

        {menJeans.map(item => {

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

      {/* Men's jacket Section */}
      <section className="men-collection-section">

        <div className="men-page-header">
          <h2 className="men-page-title">Men's Shoes</h2>

          <p className="men-page-description">
            Step into style with our latest collection of men's shoes.
          </p>
        </div>

        <div className="product-grid">

         {menShoes.map(item => {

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

      {/* Men's Shoes Section */}
      <section className="men-collection-section">

        <div className="men-page-header">
          <h2 className="men-page-title">Men's Jacket</h2>

          <p className="men-page-description">
            Upgrade your look with our latest collection of men's jackets.
          </p>
        </div>

        <div className="product-grid">

          {menJackets.map(item => {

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
    </>
  )
}

export default Men

