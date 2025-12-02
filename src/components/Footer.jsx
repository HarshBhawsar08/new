import React, { useEffect, useRef, useState } from "react";


function Footer() {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Only trigger once
        }
      },
      { threshold: 0.2 } // Trigger when 20% of footer is visible
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  return (
    <>
      <div
        ref={footerRef}
        className={`footer-section position-relative ${isVisible ? "zoom-in" : ""}`}
        style={{ marginTop: "100px" }}
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "160px",
            zIndex: 2,
          }}
        >
          <path
            d="M0,80 C180,20 360,160 540,100 C720,40 900,140 1080,70 C1260,0 1440,90 1440,90 L1440,0 L0,0 Z"
            fill="white"
          />
        </svg>

        <div className="container position-relative" style={{ zIndex: 5 }}>
          <div className="row align-items-center flex-column flex-md-row">
            <div className="col-12 col-md-6 mb-4 mb-md-0 text-center text-md-start">
              <h6 className="fw-bold text-white">CONTACT US</h6>
              <h1 className="fw-bold mb-3">Feel Free To Contact Us Anytime</h1>
              <p className="text-white-50">
                Thank you for choosing our templates. We provide you best CSS templates at
                absolutely 100% free of charge.
              </p>
            </div>
            <div className="col-12 col-md-6">
              <div className="footer-form-box w-100" style={{ maxWidth: "500px" }}>
                <input className="form-control mb-3 input-field" placeholder="Your Name.." />
                <input className="form-control mb-3 input-field" placeholder="Your E-mail.." />
                <textarea className="form-control mb-3 input-field" rows="4" placeholder="Your Message"></textarea>
                <button className="btn btn-light fw-bold px-4 py-2 rounded-pill w-100 w-md-auto">
                  Send Message Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="last"
        style={{
          backgroundImage: `url('/images/black.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: '110px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div className="footer-text" style={{ marginTop: '10px', textAlign: 'center' }}>
          <h5 className="m-0">Copyright © 2020 Inovatik - All rights reserved</h5>
          <p className="m-0">Distributed By: ThemeWagon</p>
        </div>
      </div>
    </>
  );
}

export default Footer;
