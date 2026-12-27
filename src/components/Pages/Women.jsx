import React, { useState, useEffect } from 'react'
import "./Women.css"
import ProductCard from '../ProductCard/ProductCard'
import { useCart } from '../Context/CartContext'

const womenDresses = [
  {
    id: 601,
    name: "Women's Floral Summer Dress",
    category: "Summer Dress",
    price: 1299,
    oldPrice: 1999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=700"
  },
  {
    id: 602,
    name: "Women's Elegant Party Dress",
    category: "Party Wear",
    price: 1899,
    oldPrice: 2799,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1772909566980-b06731149511?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 603,
    name: "Women's Casual Midi Dress",
    category: "Midi Dress",
    price: 1499,
    oldPrice: 2199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700"
  },
  {
    id: 604,
    name: "Women's Black Evening Dress",
    category: "Evening Wear",
    price: 2199,
    oldPrice: 2999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600091106721-ccbd6597750b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 605,
    name: "Women's Pink Floral Dress",
    category: "Floral Dress",
    price: 1199,
    oldPrice: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1578828858212-722a4b4e5c92?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 606,
    name: "Women's White Casual Dress",
    category: "Casual Wear",
    price: 1399,
    oldPrice: 1999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1668371459824-094a960a227d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 607,
    name: "Women's Blue Maxi Dress",
    category: "Maxi Dress",
    price: 1699,
    oldPrice: 2499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 608,
    name: "Women's Red Party Dress",
    category: "Party Wear",
    price: 1999,
    oldPrice: 2899,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 609,
    name: "Women's Printed Summer Dress",
    category: "Summer Wear",
    price: 999,
    oldPrice: 1599,
    rating: 4.4,
    image: "https://plus.unsplash.com/premium_photo-1661389675269-246f2848d02a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 610,
    name: "Women's Stylish Midi Dress",
    category: "Midi Dress",
    price: 1599,
    oldPrice: 2299,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1640923160720-35dddb6348ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
]


const womenBags = [
  {
    id: 701,
    name: "Women's Blue Shoulder Bag",
    category: "Shoulder Bag",
    price: 1499,
    oldPrice: 2199,
    rating: 4.7,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/thumbnail.webp"
  },
  {
    id: 702,
    name: "Women's Premium Leather Bag",
    category: "Leather Bag",
    price: 2499,
    oldPrice: 3299,
    rating: 4.8,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/thumbnail.webp"
  },
  {
    id: 703,
    name: "Women's Designer Handbag",
    category: "Designer Bag",
    price: 2999,
    oldPrice: 3999,
    rating: 4.6,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/thumbnail.webp"
  },
  {
    id: 704,
    name: "Women's White Backpack",
    category: "Backpack",
    price: 1799,
    oldPrice: 2499,
    rating: 4.5,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/thumbnail.webp"
  },
  {
    id: 705,
    name: "Women's Classic Black Handbag",
    category: "Handbag",
    price: 1999,
    oldPrice: 2799,
    rating: 4.8,
    image: "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/thumbnail.webp"
  },
  {
    id: 706,
    name: "Women's Stylish Crossbody Bag",
    category: "Crossbody Bag",
    price: 1299,
    oldPrice: 1899,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1681747685985-a401c271156c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 707,
    name: "Women's Fashion Handbag",
    category: "Fashion Bag",
    price: 1599,
    oldPrice: 2299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 708,
    name: "Women's Elegant Clutch Bag",
    category: "Clutch Bag",
    price: 999,
    oldPrice: 1499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1587467512961-120760940315?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
]



const womenSandals = [
  {
    id: 811,
    name: "Women's Brown Flat Sandals",
    category: "Flat Sandals",
    price: 699,
    oldPrice: 999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600"
  },
  {
    id: 812,
    name: "Women's Traditional Kolhapuri",
    category: "Kolhapuri Sandals",
    price: 899,
    oldPrice: 1399,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600"
  },
  {
    id: 813,
    name: "Women's Black Block Heel Sandals",
    category: "Block Heels",
    price: 1299,
    oldPrice: 1899,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1789110519493-7f5ac2d190f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 814,
    name: "Women's Beige Wedge Sandals",
    category: "Wedges",
    price: 1199,
    oldPrice: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=600"
  },
  {
    id: 815,
    name: "Women's Pink Party Sandals",
    category: "Party Sandals",
    price: 1499,
    oldPrice: 2199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600"
  },
  {
    id: 816,
    name: "Women's Golden Strap Sandals",
    category: "Strappy Sandals",
    price: 999,
    oldPrice: 1599,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1738690347694-ba8e97dea392?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 817,
    name: "Women's White Slide Sandals",
    category: "Slides",
    price: 599,
    oldPrice: 899,
    rating: 4.3,
    image: "https://plus.unsplash.com/premium_photo-1676234844384-82e1830af724?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 818,
    name: "Women's Casual Summer Sandals",
    category: "Casual Sandals",
    price: 799,
    oldPrice: 1199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1677922336367-908959f1aa9c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 819,
    name: "Women's Stylish Gladiator Sandals",
    category: "Gladiator Sandals",
    price: 1099,
    oldPrice: 1699,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
  },
  {
    id: 820,
    name: "Women's Elegant Ankle Strap Sandals",
    category: "Ankle Strap Sandals",
    price: 1399,
    oldPrice: 1999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1789110519446-77822570546e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },{
  id: 821,
  name: "Women's Red Embellished Sandals",
  category: "Party Sandals",
  price: 1299,
  oldPrice: 1899,
  rating: 4.7,
  image: "https://plus.unsplash.com/premium_photo-1738862176120-7767fce1244f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
  id: 822,
  name: "Women's Stylish Casual Slides",
  category: "Casual Slides",
  price: 749,
  oldPrice: 1199,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1584473457417-bd0afe798ae1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
}
];







const Women = () => {

const {cart, addToCart, increaseQuantity, decreaseQuantity } = useCart()
 

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])


  return (
    <>
      {/* Men's jacket Section */}
      <section className="women-collection-section">

        <div className="women-page-header">
          <h2 className="women-page-title">Women's Dresses</h2>

          <p className="women-page-description">
            Discover elegant dresses for every occasion and style.
          </p>
        </div>

        <div className="product-grid">

          {womenDresses.map(item => {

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


     {/* women's bags */}
        <section className="women-collection-section">

        <div className="women-page-header">
          <h2 className="women-page-title">Women's Bags</h2>

          <p className="women-page-description">
            Explore stylish bags that perfectly combine elegance, functionality, and everyday convenience.
          </p>
        </div>

        <div className="product-grid">

          {womenBags.map(item => {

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

{/* women'sSandals */}
        <section className="women-collection-section">

        <div className="women-page-header">
          <h2 className="women-page-title">Women's Sandals</h2>

          <p className="women-page-description">
           Step into comfort and style with our beautiful collection of women's sandals.
          </p>
        </div>

        <div className="product-grid">

          {womenSandals.map(item => {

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

export default Women


