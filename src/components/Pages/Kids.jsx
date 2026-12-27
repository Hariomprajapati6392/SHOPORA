import React, { useState,useEffect } from 'react'
import "./Kids.css"
import ProductCard from '../ProductCard/ProductCard'
import { useCart } from '../Context/CartContext';



const kidsProducts = [

  // 1. Kids T-Shirts
  {
    id: 901,
    name: "Boys Blue Printed T-Shirt",
    category: "Kids T-Shirts",
    price: 399,
    oldPrice: 599,
    rating: 4.5,
    image: "https://star-board.com/cdn/shop/collections/apparel-kids.webp?v=1764205009&width=1620"
  },
  {
    id: 902,
    name: "Kids Pink Casual T-Shirt",
    category: "Kids T-Shirts",
    price: 349,
    oldPrice: 499,
    rating: 4.4,
    image: "https://l2brands.com/cdn/shop/products/GraphicsYB520OopsieDaisyGirl_4_133269012729180929_1024x1024.png?v=1688563091"
  },
  {
    id: 903,
    name: "Kids Colorful Summer T-Shirt",
    category: "Kids T-Shirts",
    price: 449,
    oldPrice: 699,
    rating: 4.7,
    image: "https://ladnerkidsconsignment.com/cdn/shop/collections/boys-clothing.png?v=1778522923&width=3840"
  },
  {
    id: 904,
    name: "Kids Green Printed T-Shirt",
    category: "Kids T-Shirts",
    price: 299,
    oldPrice: 499,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1604303768345-038b79a8c47a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 905,
    name: "Kids Striped Cotton T-Shirt",
    category: "Kids T-Shirts",
    price: 499,
    oldPrice: 799,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1725147874938-7904e3362841?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  // 2. Kids Shirts
  {
    id: 906,
    name: "Boys Casual Printed Shirt",
    category: "Kids Shirts",
    price: 599,
    oldPrice: 899,
    rating: 4.6,
    image: "https://plus.unsplash.com/premium_photo-1723575737806-ecd7f74bf3a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 907,
    name: "Kids White Casual Shirt",
    category: "Kids Shirts",
    price: 649,
    oldPrice: 999,
    rating: 4.7,
    image: "https://plus.unsplash.com/premium_photo-1723874486879-4059a9aefa3d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 908,
    name: "Boys Checked Fashion Shirt",
    category: "Kids Shirts",
    price: 549,
    oldPrice: 799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1596392927852-2a18c336fb78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 909,
    name: "Kids Denim Style Shirt",
    category: "Kids Shirts",
    price: 699,
    oldPrice: 1099,
    rating: 4.8,
    image: "https://ladnerkidsconsignment.com/cdn/shop/collections/boys-clothing.png?v=1778522923&width=3840"
  },
  {
    id: 910,
    name: "Boys Summer Casual Shirt",
    category: "Kids Shirts",
    price: 499,
    oldPrice: 749,
    rating: 4.4,
    image: "https://plus.unsplash.com/premium_photo-1770512653198-0d3a90e5f4a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  // 3. Kids Jeans
  {
    id: 911,
    name: "Boys Blue Denim Jeans",
    category: "Kids Jeans",
    price: 799,
    oldPrice: 1199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1774641374314-6aaaf7d45d90?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 912,
    name: "Kids Classic Denim Jeans",
    category: "Kids Jeans",
    price: 749,
    oldPrice: 1099,
    rating: 4.5,
    image: "https://plus.unsplash.com/premium_photo-1675183690442-b5de4b8a3571?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 913,
    name: "Boys Light Blue Jeans",
    category: "Kids Jeans",
    price: 899,
    oldPrice: 1299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1529756148791-fbca69bfe693?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 914,
    name: "Kids Casual Denim Pants",
    category: "Kids Jeans",
    price: 699,
    oldPrice: 999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1543854704-2b1b011701e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 915,
    name: "Boys Dark Blue Jeans",
    category: "Kids Jeans",
    price: 849,
    oldPrice: 1249,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1627639678910-be8329e36789?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  // 4. Kids Dresses
  {
    id: 916,
    name: "Girls Pink Summer Dress",
    category: "Kids Dresses",
    price: 799,
    oldPrice: 1199,
    rating: 4.8,
    image: "https://mytrendyroom.com/cdn/shop/collections/girls-wear.png?v=1756383105&width=3840"
  },
  {
    id: 917,
    name: "Girls Elegant Party Dress",
    category: "Kids Dresses",
    price: 999,
    oldPrice: 1499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1759593218443-38dbd27056c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 918,
    name: "Girls Yellow Casual Dress",
    category: "Kids Dresses",
    price: 699,
    oldPrice: 999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1779292024314-0cf606ad457e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 919,
    name: "Girls Pink Floral Dress",
    category: "Kids Dresses",
    price: 849,
    oldPrice: 1299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1630494784419-5ebb909b7ee7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 920,
    name: "Girls Stylish Frock",
    category: "Kids Dresses",
    price: 749,
    oldPrice: 1099,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1667184016196-3aaf23f520b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  // 5. Kids Shoes
  {
    id: 921,
    name: "Kids White Casual Sneakers",
    category: "Kids Shoes",
    price: 899,
    oldPrice: 1399,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1742390671609-9811019fe538?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 922,
    name: "Boys Sports Shoes",
    category: "Kids Shoes",
    price: 1099,
    oldPrice: 1599,
    rating: 4.8,
    image: "https://media.istockphoto.com/id/1204009732/photo/baby-sneakers.webp?a=1&b=1&s=612x612&w=0&k=20&c=XP3VHYaBfBVvK97kOXTC7FeDqZpbK0HSX51GbH6X6NE="
  },
  {
    id: 923,
    name: "Girls Pink Casual Shoes",
    category: "Kids Shoes",
    price: 999,
    oldPrice: 1499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1636983740715-eeba6201d1d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 924,
    name: "Kids Canvas Sneakers",
    category: "Kids Shoes",
    price: 799,
    oldPrice: 1199,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1742390671587-38df317d351d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 925,
    name: "Kids Colorful Casual Shoes",
    category: "Kids Shoes",
    price: 949,
    oldPrice: 1399,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1766129486324-2d8894484750?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },

  // 6. Kids Sandals
  {
    id: 926,
    name: "Kids Blue Casual Sandals",
    category: "Kids Sandals",
    price: 499,
    oldPrice: 799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1623739651768-226a8c7ed444?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 927,
    name: "Girls Pink Party Sandals",
    category: "Kids Sandals",
    price: 599,
    oldPrice: 899,
    rating: 4.7,
    image: "https://media.istockphoto.com/id/147710133/photo/summer-shoes.jpg?s=612x612&w=0&k=20&c=dGc4uEp_yLlZ7a_5VJ5zJ_EK1MCbex8Of1eFspqogGg="
  },
  {
    id: 928,
    name: "Boys Comfortable Daily Sandals",
    category: "Kids Sandals",
    price: 449,
    oldPrice: 699,
    rating: 4.4,
    image: "https://media.istockphoto.com/id/184679952/photo/blue-sandals-slippers-on-the-sand.jpg?s=612x612&w=0&k=20&c=fRzn4oY_WkMIt7-mx66nd-lbEcwvbaXAZqnYOrTguAM="
  },
  {
    id: 929,
    name: "Kids Brown Strap Sandals",
    category: "Kids Sandals",
    price: 549,
    oldPrice: 849,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1744789759290-1ca5fc539bc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 930,
    name: "Girls Stylish Summer Sandals",
    category: "Kids Sandals",
    price: 649,
    oldPrice: 999,
    rating: 4.8,
    image: "https://media.istockphoto.com/id/545120662/photo/the-girl-on-the-beach-sunset-scene-on-the-river.jpg?s=612x612&w=0&k=20&c=wAMwYyRMH1Rsi546YbqYprX_rRhIpIaUixxM-sk5BN8="
  }

];


const Kids = () => {

 const {cart, addToCart, increaseQuantity, decreaseQuantity } = useCart()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])



  return (
    <>
  {/* Kids's dress*/}
<section className="kids-collection-section">

  <div className="kids-page-header">
  <h2 className="kids-page-title">Kid's Dresses</h2>

  <p className="kids-page-description">
    Discover elegant dresses for every occasion and style.
  </p>
</div>

  <div className="product-grid">

     {kidsProducts.map(item => {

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

export default Kids


