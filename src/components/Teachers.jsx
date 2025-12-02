import React, { useState, useEffect, useRef } from "react";

function Teachers() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

 
  const imagePairs = [
    ["/images/teacher2.jpg", "/images/teacher3.jpg"],
    ["/images/teacher4.jpg", "/images/teacher1.jpg"],
  ];

  const [currentPair, setCurrentPair] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPair((prev) => (prev + 1) % imagePairs.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [mainImg, secondaryImg] = imagePairs[currentPair];

  return (
    <div
      ref={sectionRef}
      className={`container py-5 ${isVisible ? "fade-in-up" : "hidden-section"}`}
      style={{ marginTop: "30px", transition: "1s ease-in-out" }}
    >
      <div className="row align-items-center">
       
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <h1 className="fw-bold" style={{ color: "#b38b00" }}>High Quality</h1>
          <h2 className="fw-bold fs-4 fs-md-2">Let's Start Your Education!</h2>
          <p className="text-muted w-100 w-md-75">
            It is a long established fact that a reader will be distracted by the readable content.
          </p>
          <button className="btn-teacher px-4 py-2 mt-3 mt-md-4">
            Make Appointment
          </button>
        </div>

        <div className="col-12 col-md-6 d-flex flex-column align-items-start mt-4 mt-md-0">
          <div className="teacher-main-img w-100" style={{ maxWidth: "500px" }}>
            <img
              src={mainImg}
              alt="Main Teacher"
              className="img-fluid  shadow mb-3"
              style={{ width: "100%", objectFit: "cover", transition: "opacity 1s" }}
            />

            <img
              src={secondaryImg}
              alt="Secondary Teacher"
              className="img-fluid  shadow"
              style={{
                width: "50%",
                maxWidth: "250px",
                objectFit: "cover",
                marginLeft: "25%",
                transition: "opacity 1s"
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Teachers;
