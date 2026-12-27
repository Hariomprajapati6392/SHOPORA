
import React from 'react'
import { Link } from 'react-router'
import { MapPin, Phone, Mail,Clock,Minus  } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import "./Footer.css"

const Footer = () => {

    return (
        <footer className="Footer">

            <div className="footer-box">

                {/* Brand Section */}
                <section className="shopora">
                    <h2>SHOP<span>ORA</span></h2>
                    <h4>Your Style, Your Identity.</h4>
                    <p>
                        From everyday essentials to standout fashion,
                        Shopora brings you a perfect blend of style,
                        quality, and convenience.
                    </p>

                    <div className="social-icons">
                        <a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=rzoc5pq"><FaInstagram /></a>
                        <a href="#"><FaFacebookF /></a>
                        <a href="#"><FaTwitter /></a>
                    </div>
                </section>

                {/* Explore Section */}
                <section className="footer-links">
                    <h3>Shop Categories</h3>

                    <div>
                        <Link to="/men">Men's Collection</Link>
                        <Link to="/women">Women's Collection</Link>
                        <Link to="/kids">Kids Collection</Link>
                        <Link to="#">Shoes & Footwear</Link>
                        <Link to="/Accessories">Fashion Accessories</Link>
                    </div>
                </section>

                {/* Customer Care */}
                <section className="footer-links">
                    <h3>Help & Support</h3>

                    <div>
                        <Link to="/About">About Shopora</Link>
                        <Link to="/Contact">Contact Us</Link>  
                        <Link to="/Cart">Shipping Information</Link>
                        <Link to="/ReturnRefund">Return & Refund Policy</Link>
                        <Link to="/Privacy">Privacy Policy</Link>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="footer-contact">
                    <h3>Contact Information</h3>

                    <p>
                        <MapPin />
                        Jaipur, Rajasthan, India
                    </p>

                    <p>
                        <Phone />
                        +91 6392692537
                    </p>

                    <p>
                        <Mail />
                        support@shopora.com
                    </p>
                    <p className="working-hours">
                        <Clock /> <span>Monday<Minus/> Saturday: 9 AM<Minus/>6 PM</span>
                       
                    </p>
                </section>

            </div>

            {/* Bottom Footer */}
            <div className="footer-bottom">
                <p>© 2026 Shopora. All Rights Reserved.</p>

                <div>
                    <Link to="/Privacy">Privacy Policy</Link>
                    <Link to="/Privacy">Terms & Conditions</Link>
                </div>
            </div>

        </footer>
    )
}

export default Footer
