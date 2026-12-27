
import React,{useEffect} from 'react'
import { Link } from 'react-router'
import {
  ShieldCheck,
  Database,
  LockKeyhole,
  Cookie,
  UserRound,
  Mail,
  Eye,
  FileText
} from 'lucide-react'

import './Privacy.css'

const Privacy = () => {


     useEffect(() => {
            window.scrollTo({
              top: 0,
              behavior: "instant"
            })
          }, [])


  return (
    <div className="privacy-page">

      {/* Hero Section */}
      <section className="privacy-hero">

        <div className="privacy-hero-icon">
          <ShieldCheck size={45} />
        </div>

        <h1>Privacy <span>Policy</span></h1>

        <p>
          Your privacy matters to us. Learn how Shopora
          collects, uses and protects your personal information.
        </p>

        <span className="privacy-updated">
          Last Updated: December 18, 2026
        </span>

      </section>


      {/* Introduction */}
      <section className="privacy-container">

        <div className="privacy-intro">

          <div className="privacy-side-icon">
            <FileText />
          </div>

          <div>
            <h2>Welcome to Shopora!</h2>

            <p>
              At Shopora, we value your trust and respect your
              privacy. This Privacy Policy explains how we
              collect, use, store and protect your information
              when you visit our website or use our services.
            </p>

            <p>
              By using our website, you acknowledge this
              Privacy Policy. Please read it carefully to
              understand our privacy practices.
            </p>
          </div>

        </div>


        {/* Information Collection */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <Database />
          </div>

          <div className="privacy-content">
            <h2>1. Information We Collect</h2>

            <p>
              When you use Shopora, we may collect the following
              types of information:
            </p>

            <ul>
              <li>
                <strong>Personal Information:</strong>
                Name, email address, phone number and delivery address.
              </li>

              <li>
                <strong>Account Information:</strong>
                Login details and account preferences.
              </li>

              <li>
                <strong>Order Information:</strong>
                Products purchased, order history and delivery details.
              </li>

              <li>
                <strong>Technical Information:</strong>
                Browser type, device information and website usage data.
              </li>
            </ul>
          </div>

        </div>


        {/* How We Use Information */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <Eye />
          </div>

          <div className="privacy-content">
            <h2>2. How We Use Your Information</h2>

            <p>
              We may use the collected information for the
              following purposes:
            </p>

            <ul>
              <li>To process and manage your orders.</li>
              <li>To provide customer support and assistance.</li>
              <li>To improve our website and shopping experience.</li>
              <li>To communicate order updates and important notifications.</li>
              <li>To prevent fraudulent or unauthorized activities.</li>
            </ul>
          </div>

        </div>


        {/* Cookies */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <Cookie />
          </div>

          <div className="privacy-content">
            <h2>3. Cookies Policy</h2>

            <p>
              Our website may use cookies and similar technologies
              to improve website functionality and understand
              how visitors interact with our services.
            </p>

            <p>
              Cookies can help remember your preferences and
              improve your browsing experience. You can manage
              cookies through your browser settings.
            </p>
          </div>

        </div>


        {/* Data Security */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <LockKeyhole />
          </div>

          <div className="privacy-content">
            <h2>4. Data Security</h2>

            <p>
              We take reasonable measures to protect your
              personal information from unauthorized access,
              misuse, alteration or disclosure.
            </p>

            <p>
              However, no method of online transmission or
              electronic storage is completely secure.
              We cannot guarantee absolute security.
            </p>
          </div>

        </div>


        {/* Third Party */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <UserRound />
          </div>

          <div className="privacy-content">
            <h2>5. Third-Party Services</h2>

            <p>
              We may use third-party services to support
              website operations, payment processing,
              analytics and delivery services.
            </p>

            <p>
              These services may process relevant information
              according to their own privacy policies and
              applicable terms.
            </p>
          </div>

        </div>


        {/* User Rights */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <ShieldCheck />
          </div>

          <div className="privacy-content">
            <h2>6. Your Privacy Rights</h2>

            <p>
              Depending on applicable laws, you may have
              certain rights regarding your personal information:
            </p>

            <ul>
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of eligible personal information.</li>
              <li>Manage your communication preferences.</li>
            </ul>
          </div>

        </div>


        {/* Policy Changes */}
        <div className="privacy-section">

          <div className="privacy-section-icon">
            <FileText />
          </div>

          <div className="privacy-content">
            <h2>7. Changes to This Privacy Policy</h2>

            <p>
              Shopora may update this Privacy Policy from
              time to time. Any changes will be published
              on this page with an updated revision date.
            </p>
          </div>

        </div>


        {/* Contact Box */}
        <div className="privacy-contact">

          <Mail size={35} />

          <h2>Have Questions About Your Privacy?</h2>

          <p>
            If you have any questions or concerns about
            this Privacy Policy, feel free to contact us.
          </p>

          <Link to="/Contact" className="privacy-contact-btn">
            Contact Us
          </Link>

          <span>support@shopora.com</span>

        </div>

      </section>

    </div>
  )
}

export default Privacy
