import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div>
        <section className='text-and-from'>
            <div className='call-write'>
                <div>
                    <button>📞</button>
                    <h4>Call To Us</h4>
                </div>
                <p>We are available 24/7, 7 days a week.</p>
                <p>Phone: +8801611112222</p>
                <hr />
                <div>
                    <button>✉</button>
                    <h4> Write To Us</h4>
                </div>
                <p>Fill out our form and we will contact you within 24 hours.</p>
                <p>Emails: customer@exclusive.com</p>
                <p>Emails: support@exclusive.com</p>
            </div>

            <div className="contact-container">
      <form className="contact-form">
        <div className="row">
          <input type="text" placeholder="Your Name *" />
          <input type="email" placeholder="Your Email *" />
          <input type="text" placeholder="Your Phone *" />
        </div>

        <textarea placeholder="Your Message"></textarea>

        <div className="btn-box">
          <button type="submit">Send Massage</button>
        </div>
      </form>
    </div>
        </section>




    </div>
  )
}

export default Contact