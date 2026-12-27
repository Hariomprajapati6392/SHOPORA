
import React ,{useEffect}from 'react'
import { Link } from 'react-router'
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShoppingBag
} from 'lucide-react'

import { useCart } from '../Context/CartContext'
import './Cart.css'

const Cart = () => {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal
  } = useCart()

useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])



  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>Shopping Cart</h1>
        <p>Review your items before checkout.</p>
      </div>

      {cart.length === 0 ? (

        <div className="empty-cart">

          <ShoppingBag size={65} />

          <h2>Your Cart is Empty!</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/Men" className="continue-shopping">
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="cart-container">

          <div className="cart-products">

            {cart.map(item => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>{item.category}</p>

                  <h4>₹{item.price.toLocaleString('en-IN')}</h4>

                  <div className="quantity-box">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                </div>

                <div className="cart-item-right">

                  <h3>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </h3>

                  <button
                    className="delete-cart"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>


          {/* Order Summary */}

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Products</span>
              <span>{cart.length}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <h2>₹{cartTotal.toLocaleString('en-IN')}</h2>
            </div>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

            <Link to="/Men" className="back-shopping">
              Continue Shopping
            </Link>

          </div>

        </div>

      )}

    </div>
  )
}

export default Cart
