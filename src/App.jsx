import React, { useState } from "react";
import "./App.css";

// --- Data ---
const services = [
  {
    id: 1,
    title: "Haircut & Styling",
    price: "Starting at ₹500",
    desc: "Expert styling that complements your face, including curly hair management.",
  },
  {
    id: 2,
    title: "Bridal Makeup",
    price: "Custom Packages",
    desc: "Flawless and stunning bridal makeovers for your special day.",
  },
  {
    id: 3,
    title: "Hair Care & Spa",
    price: "Starting at ₹800",
    desc: "Professional hair treatments in a hygienic and soothing atmosphere.",
  },
  {
    id: 4,
    title: "Facial & Skin Care",
    price: "Starting at ₹1000",
    desc: "Rejuvenating skin treatments using premium products.",
  },

  {
    id: 1,
    title: "Haircut & Styling",
    price: "Starting at ₹500",
    desc: "Expert styling that complements your face, including curly hair management.",
  },
  {
    id: 2,
    title: "Bridal Makeup",
    price: "Custom Packages",
    desc: "Flawless and stunning bridal makeovers for your special day.",
  },
  {
    id: 3,
    title: "Hair Care & Spa",
    price: "Starting at ₹800",
    desc: "Professional hair treatments in a hygienic and soothing atmosphere.",
  },
  {
    id: 4,
    title: "Facial & Skin Care",
    price: "Starting at ₹1000",
    desc: "Rejuvenating skin treatments using premium products.",
  },
];

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    alt: "Salon Interior",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
    alt: "Makeup Station",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    alt: "Hair Styling",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
    alt: "Bridal Prep",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
    alt: "Cosmetics",
  },
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    alt: "Salon Interior",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
    alt: "Makeup Station",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    alt: "Hair Styling",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
    alt: "Bridal Prep",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
    alt: "Cosmetics",
  },
];

const reviews = [
  {
    name: "पल्लवी",
    time: "3 months ago",
    rating: 5,
    text: "Soothing atmosphere.. Very very professional still kindly caring service by owner made it worth..",
  },
  {
    name: "fatema shabbir",
    time: "4 months ago",
    rating: 5,
    text: "The place is very chic. Farida Ben is very friendly and welcoming. She's very good at her work. I liked the privacy too.",
  },
  {
    name: "Alefiyah Nulwala",
    time: "a year ago",
    rating: 5,
    text: "Farida Ben gave me a stunning makeover, and I absolutely loved the result!",
  },
];

// --- Components ---
const Header = () => (
  <header className="header">
    <div className="container header-content">
      <div className="logo-section">
        <h1>Touch Of Beauty</h1>
        <h1>टच ऑफ़ ब्यूटी</h1>
      </div>
      <nav className="nav-links">
        <a href="#services">Services</a>
        <a href="#reviews">Reviews</a>
        <a href="#book" className="btn-primary nav-btn">
          Book Now
        </a>
      </nav>
    </div>
  </header>
);

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment Request:", formData);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "",
        service: "",
        notes: "",
      });
    }, 4000);
  };

  if (isSubmitted) {
    return (
      <div className="success-message">
        <h4>Request Sent Successfully! 🎉</h4>
        <p>
          Thank you, {formData.name}. We will call you at {formData.phone}{" "}
          shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      <h3>Request an Appointment</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
          />
        </div>
        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit number"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Preferred Date *</label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Preferred Time *</label>
          <input
            type="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            min="10:30"
            max="20:00"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Service Required *</label>
        <select
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / Not Sure</option>
        </select>
      </div>

      <div className="form-group">
        <label>Additional Notes</label>
        <textarea
          className="contact-textarea"
          name="notes"
          rows="3"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Any specific requests?"
        ></textarea>
      </div>

      <button type="submit" className="btn-primary submit-btn">
        Confirm Request
      </button>
      <p className="form-note">
        We will contact you to confirm the exact time and availability.
      </p>
    </form>
  );
};

// --- Main App Component ---
export default function App() {
  return (
    <div className="app-wrapper">
      <Header />

      <section className="hero">
        <h2>Your Personal Touch of Beauty</h2>
        <p>
          A chic, private, and welcoming beauty parlour by Farida Ben. Located
          in Bhendi Bazaar, Mumbai.
        </p>
        <a href="#book" className="btn-primary hero-btn">
          Book an Appointment
        </a>
      </section>

      <section id="services" className="services-section container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Professional care in a soothing atmosphere.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h4>{service.title}</h4>
              <p className="price">{service.price}</p>
              <p className="desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery-section">
        <div className="container">
          <h2 className="section-title">Inside the Parlour</h2>
          <div className="gallery-grid">
            {galleryImages.map((img) => (
              <div key={img.id} className="gallery-item">
                <img src={img.url} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="booking-section">
        <div className="container booking-grid">
          <div className="contact-info">
            <h3>Visit the Parlour</h3>
            <p className="subtitle">
              Enjoy complete privacy and homely care with our expert, Farida
              Ben.
            </p>

            <div className="info-details">
              <p>
                <strong>📍 Address:</strong>
                <br />
                2nd floor, S - 73, Al Ezz tower,
                <br />
                SBUT sector 6, Bhendi Bazaar,
                <br />
                Mumbai, Maharashtra 400003
              </p>
              <p>
                <strong>🕒 Hours:</strong>
                <br />
                Opens daily at 10:30 AM
              </p>
              <p>
                <strong>📞 Phone:</strong>
                <br />
                <a href="tel:09892292862">098922 92862</a>
              </p>
            </div>

            <div className="info-note">
              <p>
                <strong>Note:</strong> Booking through the form will send a
                request. We will call you to confirm your slot based on
                availability.
              </p>
            </div>
          </div>
          <div className="form-wrapper">
            <AppointmentForm />
          </div>
        </div>
      </section>

      <section id="reviews" className="reviews-section container">
        <div className="section-header">
          <h2>Loved by Our Clients (4.8 ⭐)</h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <h4>{review.name}</h4>
                <span className="stars">{"★".repeat(review.rating)}</span>
              </div>
              <p className="review-text">"{review.text}"</p>
              <p className="review-time">- {review.time}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer with Maps */}
      <footer id="location" className="footer-main">
        <div className="container footer-grid">
          <div className="footer-info">
            <h3 className="footer-logo">Touch Of Beauty</h3>
            <p>
              2nd floor, S - 73, Al Ezz tower, SBUT sector 6, Bhendi Bazaar,
              Mumbai, Maharashtra 400003
            </p>
            <div className="footer-contact">
              <p>📞 098922 92862</p>
              <p>⏰ 10:30 AM - 08:00 PM</p>
            </div>
          </div>

          <div className="footer-map">
            {/* Google Maps Iframe */}
            <iframe
              title="Touch of Beauty Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.352908674495!2d72.8313387!3d18.9600155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf613751080d%3A0x53b131616751cbb2!2sTouch%20Of%20Beauty!5e0!3m2!1sen!2sin!4v1773176315686!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "10px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Touch Of Beauty. Developed By UNIVERSE LOGIC.
          </p>
        </div>
      </footer>
    </div>
  );
}
