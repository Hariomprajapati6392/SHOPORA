
import React, {useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ShoppingBag
} from 'lucide-react'

import './Register.css'

const Register = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleRegister = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password do not match!")
      return
    }

    alert("Registration form submitted successfully!")

    console.log(formData)
  }

 useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    })
  }, [])



  return (
    <div className="register-page">

      <div className="register-container">

        {/* Left Banner */}

        <div className="register-banner">

          <div className="register-brand">
            <ShoppingBag size={28} />
            <span>SHOPORA</span>
          </div>

          <div className="register-banner-content">

            <span className="register-tag">
              JOIN OUR COMMUNITY
            </span>

            <h1>
              Start Your
              <br />
              Style <span>Journey.</span>
            </h1>

            <p>
              Create your Shopora account and explore
              fashion that matches your personality.
            </p>

            <div className="register-features">
              <p>✓ Discover Latest Collections</p>
              <p>✓ Exclusive Shopping Offers</p>
              <p>✓ Easy & Convenient Shopping</p>
            </div>

          </div>

          <div className="register-banner-bottom">
            <p>Be Stylish. Be Yourself.</p>
          </div>

        </div>


        {/* Right Form */}

        <div className="register-form-section">

          <div className="register-form-wrapper">

            <div className="register-heading">
              <h2>Create Account</h2>
              <p>Fill in your details to get started.</p>
            </div>

            <form onSubmit={handleRegister}>

              {/* Full Name */}

              <div className="register-input-group">
                <label>Full Name</label>

                <div className="register-input-box">
                  <UserRound size={19} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              {/* Email */}

              <div className="register-input-group">
                <label>Email Address</label>

                <div className="register-input-box">
                  <Mail size={19} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              {/* Phone */}

              <div className="register-input-group">
                <label>Phone Number</label>

                <div className="register-input-box">
                  <Phone size={19} />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                  />
                </div>
              </div>


              {/* Password */}

              <div className="register-input-group">
                <label>Password</label>

                <div className="register-input-box">
                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength="8"
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>
              </div>


              {/* Confirm Password */}

              <div className="register-input-group">
                <label>Confirm Password</label>

                <div className="register-input-box">
                  <LockKeyhole size={19} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>
              </div>


              {/* Terms */}

              <div className="register-terms">
                <label>
                  <input type="checkbox" required />
                  <span>
                    I agree to the
                    <Link to="/privacy"> Privacy Policy</Link>
                    and Terms & Conditions.
                  </span>
                </label>
              </div>


              {/* Button */}

              <button type="submit" className="register-submit-btn">
                Create My Account
              </button>

            </form>


            <div className="register-login-link">
              <p>
                Already have an account?
                <Link to="/Login"> Login</Link>
              </p>
            </div>

            <div className="register-footer-text">
              <p>© 2026 SHOPORA. All Rights Reserved.</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Register
