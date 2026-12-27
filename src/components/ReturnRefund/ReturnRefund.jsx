
import React,{useEffect} from 'react'
import { Link } from 'react-router'
import {
  RotateCcw,
  PackageCheck,
  ShieldCheck,
  Wallet,
  Clock,
  AlertCircle,
  ShoppingBag,
  Mail,
  Truck
} from 'lucide-react'

import './ReturnRefund.css'

const ReturnRefund = () => {

  useEffect(() => {
            window.scrollTo({
              top: 0,
              behavior: "instant"
            })
          }, [])

  return (
    <div className="return-page">

      {/* Hero Section */}
      <section className="return-hero">

        <div className="return-hero-icon">
          <RotateCcw size={45} />
        </div>

        <h1>Return & <span>Refund Policy</span></h1>

        <p>
          Your satisfaction matters to us. Learn about our
          return, exchange and refund process at Shopora.
        </p>

        <span className="return-updated">
          Last Updated: December 18, 2026
        </span>

      </section>


      {/* Main Content */}
      <section className="return-container">

        {/* Introduction */}
        <div className="return-intro">

          <div className="return-side-icon">
            <ShoppingBag />
          </div>

          <div>
            <h2>Shopping with Confidence!</h2>

            <p>
              At Shopora, we want you to love every purchase.
              If a product does not meet your expectations,
              you can request a return or refund according
              to the conditions mentioned in this policy.
            </p>

            <p>
              Please read the following guidelines carefully
              before requesting a return or refund.
            </p>
          </div>

        </div>


        {/* Return Policy */}
        <div className="return-section">

          <div className="return-section-icon">
            <RotateCcw />
          </div>

          <div className="return-content">
            <h2>1. Return Policy</h2>

            <p>
              Eligible products may be returned within the
              return period specified on the respective
              product page or at the time of purchase.
            </p>

            <p>
              Products must be unused, unworn, unwashed
              and returned in their original packaging
              with all tags and accessories intact.
            </p>
          </div>

        </div>


        {/* Eligibility */}
        <div className="return-section">

          <div className="return-section-icon">
            <ShieldCheck />
          </div>

          <div className="return-content">
            <h2>2. Eligibility for Returns</h2>

            <p>To qualify for a return, the following conditions should be met:</p>

            <ul>
              <li>The product must be unused and in original condition.</li>
              <li>Original tags, labels and packaging should be intact.</li>
              <li>Proof of purchase or order details must be provided.</li>
              <li>The return request must be submitted within the applicable return window.</li>
              <li>The product must be eligible for return as mentioned on its product page.</li>
            </ul>
          </div>

        </div>


        {/* Non Returnable */}
        <div className="return-section">

          <div className="return-section-icon">
            <AlertCircle />
          </div>

          <div className="return-content">
            <h2>3. Non-Returnable Products</h2>

            <p>
              Certain products may not be eligible for return
              due to hygiene, safety or product-specific reasons.
            </p>

            <ul>
              <li>Products marked as non-returnable.</li>
              <li>Personal care and hygiene products, where applicable.</li>
              <li>Products damaged due to improper use after delivery.</li>
              <li>Products returned without original tags or packaging, where required.</li>
            </ul>

            <p>
              Please check the return eligibility mentioned
              on the product page before placing an order.
            </p>
          </div>

        </div>


        {/* Return Process */}
        <div className="return-section">

          <div className="return-section-icon">
            <PackageCheck />
          </div>

          <div className="return-content">
            <h2>4. How to Request a Return</h2>

            <p>Follow these simple steps to request a return:</p>

            <ol>
              <li>Visit our Contact Us page.</li>
              <li>Share your order ID and product details.</li>
              <li>Explain the reason for requesting a return.</li>
              <li>Our support team will review your request.</li>
              <li>Follow the return instructions provided by our team.</li>
            </ol>

            <p>
              Returns are subject to verification and approval
              according to our return conditions.
            </p>
          </div>

        </div>


        {/* Refund Process */}
        <div className="return-section">

          <div className="return-section-icon">
            <Wallet />
          </div>

          <div className="return-content">
            <h2>5. Refund Process</h2>

            <p>
              Once your returned product is received and
              inspected, we will notify you about the
              approval or rejection of your refund.
            </p>

            <ul>
              <li>Approved refunds will be initiated through the applicable payment method.</li>
              <li>Refunds will generally be processed to the original payment method.</li>
              <li>Bank or payment provider processing times may vary.</li>
              <li>Any applicable refund deductions will be communicated before processing.</li>
            </ul>

            <p>
              The time taken for the refunded amount to appear
              in your account may depend on your bank or
              payment provider.
            </p>
          </div>

        </div>


        {/* Damaged Product */}
        <div className="return-section">

          <div className="return-section-icon">
            <Truck />
          </div>

          <div className="return-content">
            <h2>6. Damaged or Wrong Products</h2>

            <p>
              If you receive a damaged, defective or incorrect
              product, please contact our support team as soon
              as possible after delivery.
            </p>

            <ul>
              <li>Provide your order ID and product details.</li>
              <li>Share clear photographs or videos showing the issue.</li>
              <li>Keep the original packaging until the issue is resolved.</li>
            </ul>

            <p>
              Our team will review the issue and guide you
              through the available resolution options.
            </p>
          </div>

        </div>


        {/* Cancellation */}
        <div className="return-section">

          <div className="return-section-icon">
            <Clock />
          </div>

          <div className="return-content">
            <h2>7. Order Cancellation</h2>

            <p>
              You may request cancellation before your order
              is dispatched. Once an order has been shipped,
              cancellation may no longer be available.
            </p>

            <p>
              For prepaid orders, approved cancellations
              will be refunded according to our refund process.
            </p>
          </div>

        </div>


        {/* Contact Support */}
        <div className="return-contact">

          <Mail size={38} />

          <h2>Need Help with a Return or Refund?</h2>

          <p>
            Our support team is here to assist you.
            Contact us if you have questions about your
            order, return or refund.
          </p>

          <Link to="/Contact" className="return-contact-btn">
            Contact Support
          </Link>

          <span>support@shopora.com</span>

        </div>

      </section>

    </div>
  )
}

export default ReturnRefund
