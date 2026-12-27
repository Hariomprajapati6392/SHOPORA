
import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shoporaCart")
    return savedCart ? JSON.parse(savedCart) : []
  })

  // LocalStorage update
  const updateCart = (newCart) => {
    setCart(newCart)
    localStorage.setItem("shoporaCart", JSON.stringify(newCart))
  }

  // Add to Cart
  const addToCart = (product) => {

    const existingProduct = cart.find(
      item => item.id === product.id
    )

    if (existingProduct) {

      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      updateCart(updatedCart)

    } else {

      updateCart([
        ...cart,
        { ...product, quantity: 1 }
      ])

    }
  }

  // Increase Quantity
  const increaseQuantity = (id) => {

    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )

    updateCart(updatedCart)
  }

  // Decrease Quantity
  const decreaseQuantity = (id) => {

    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0)

    updateCart(updatedCart)
  }

  // Delete Product
  const removeFromCart = (id) => {

    const updatedCart = cart.filter(
      item => item.id !== id
    )

    updateCart(updatedCart)
  }

  // Total Quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  // Total Price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  )
}

// Custom Hook
export const useCart = () => {
  return useContext(CartContext)
}
