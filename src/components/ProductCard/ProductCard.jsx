import React from 'react'
import { Plus, Minus, ShoppingCart, Star } from 'lucide-react'
import './ProductCard.css'

const ProductCard = ({
  product,
  quantity,
  addToCart,
  increaseQuantity,
  decreaseQuantity
}) => {

  const discount = product.oldPrice > product.price
    ? Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      )
    : 0

  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        {discount > 0 && (
          <span className="product-badge">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="product-details">

        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <div className="product-rating">
          <Star size={15} fill="#F59E0B" color="#F59E0B" />
          <span>{product.rating}</span>
        </div>

        <div className="product-price">
          <strong>
            ₹{product.price.toLocaleString('en-IN')}
          </strong>

          <del>
            ₹{product.oldPrice.toLocaleString('en-IN')}
          </del>
        </div>

        {quantity === 0 ? (

          <button
            type="button"
            className="add-cart-btn"
            onClick={() => addToCart(product.id)}
          >
            <ShoppingCart size={17} />
            Add to Cart
          </button>

        ) : (

          <div className="quantity-control">

            <button
              type="button"
              onClick={() => decreaseQuantity(product.id)}
              aria-label="Decrease quantity"
            >
              <Minus size={17} />
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => increaseQuantity(product.id)}
              aria-label="Increase quantity"
            >
              <Plus size={17} />
            </button>

          </div>

        )}

      </div>
    </div>
  )
}

export default ProductCard
