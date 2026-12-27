
import React, {useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShoppingBag
} from 'lucide-react'

import './Login.css'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    
  }

 useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])


  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Side */}
        <div className="login-banner">

          <div className="login-brand">
            <ShoppingBag size={28} />
            <span>SHOPORA</span>
          </div>

          <div className="login-banner-content">
            <span className="banner-tag">WELCOME BACK</span>

            <h1>
              Your Style.
              <br />
              Your <span>Story.</span>
            </h1>

            <p>
              Discover the latest fashion trends and
              make every moment stylish with Shopora.
            </p>
          </div>

          <div className="login-banner-bottom">
            <p>Style that speaks for you.</p>
          </div>

        </div>


        {/* Right Side */}
        <div className="login-form-section">

          <div className="login-form-wrapper">

            <div className="login-heading">
              <h2>Welcome Back!</h2>
              <p>Please login to your account.</p>
            </div>

            <form onSubmit={handleLogin}>

              {/* Email */}
              <div className="login-input-group">
                <label>Email Address</label>

                <div className="login-input-box">
                  <Mail size={19} />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>


              {/* Password */}
              <div className="login-input-group">
                <label>Password</label>

                <div className="login-input-box">
                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>
              </div>


             


              {/* Login Button */}
              <button type="submit" className="login-submit-btn">
                Login to Account
              </button>

            </form>


            <div className="login-register">
              <p>
                Don't have an account?
                <Link to="/Register"> Create Account</Link>
              </p>
            </div>

            <div className="login-footer-text">
              <p>© 2026 SHOPORA. All Rights Reserved.</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Login
