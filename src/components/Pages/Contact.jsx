
import React,{useEffect}from 'react'
import { MapPin, Phone, Mail, Clock, Send,Minus} from 'lucide-react'
import './Contact.css'

const Contact = () => {

      useEffect(() => {
        window.scrollTo({
          top: 0,
          behavior: "instant"
        })
      }, [])

  return (
    <div className="contact-page">

      {/* Page Header */}
      <div className="contact-heading">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Get in touch with us
          for any questions or assistance.
        </p>
      </div>

      {/* Contact Main Section */}
      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p className="info-description">
            Have questions about our products or orders?
            Our team is always ready to help you.
          </p>

          <div className="info-item">
            <div className="info-icon">
              <MapPin />
            </div>
            <div>
              <h3>Our Location</h3>
              <p>Jaipur, Rajasthan, India</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <Phone />
            </div>
            <div>
              <h3>Phone Number</h3>
              <p>+91 6392692537</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <Mail />
            </div>
            <div>
              <h3>Email Address</h3>
              <p>support@shopora.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <Clock />
            </div>
            <div>
              <h3>Working Hours</h3>
              <p>Monday <Minus size={18}/>Saturday: 9 AM <Minus size={18}/> 6 PM</p>
            </div>
          </div>

          <div className="contact-social">
            <h3>Follow Us</h3>
            <p>Stay connected with Shopora.</p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-box">

          <h2>Send Us a Message</h2>

          <p className="form-description">
            Fill out the form below and we'll get back to you.
          </p>

          <form className="contact-form">

            <div className="form-group">
              <label>Your Name</label>
              <input 
                type="text" 
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input 
                type="text" 
                placeholder="Enter message subject"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea 
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="send-btn">
              Send Message <Send size={18} />
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Contact
