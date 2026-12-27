import React from 'react'
import {  ShoppingCart } from "lucide-react"
import { Link, Outlet } from 'react-router'
import Footer from '../Footer/Footer'
import { useCart } from '../Context/CartContext'
import "./Header.css"
const Header = () => {

const { cartCount}=useCart()

  return (
    <>
      <header className="header">

        <div className="header-container">

          <Link to="/" className="logo">
            SHOPORA
          </Link>

          <nav className="nav-menu">
            <Link to="/">Home</Link>
            <Link to="/Men">Men</Link>
            <Link to="/Women">Women</Link>
            <Link to="/Kids">Kids</Link>
            <Link to="/Contact">Contact</Link>
          </nav>

          <div className="header-actions">
            <Link to="/Cart" className="cart-link">
              <ShoppingCart size={21} />
              <span className="cart-count">{cartCount}</span>
            </Link>

          <Link to="/Login" style={{textDecoration:"none"}} >
          <button className="login-btn">Login</button>
          </Link>
            
          </div>

        </div>
      </header>

          <Outlet />
    
      <Footer/>
    </>
  )
}

export default Header


