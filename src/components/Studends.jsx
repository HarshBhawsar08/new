import React, { useEffect } from "react";

function Studends() {

    useEffect(() => {
        const elements = document.querySelectorAll(".scroll-reveal");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        });

        elements.forEach((el) => observer.observe(el));
    }, []);

    const reviews = [
        {
            name: "Rahul Sharma",
            role: "Student",
            photo: "https://i.pravatar.cc/300?img=12",
            review:
                "Ranker platform ने मेरी preparation को बहुत easy और effective बना दिया। Teachers की explanation और content दोनों high quality हैं!",
            rating: 5,
        },
        {
            name: "Priya Singh",
            role: "Medical Aspirant",
            photo: "https://i.pravatar.cc/300?img=32",
            review:
                "Ranker platform ने मेरी preparation को बहुत easy और effective बना दिया। Teachers की explanation और content दोनों high quality हैं!",
            rating: 5,
        },
        {
            name: "Aman Verma",
            role: "NEET Student",
            photo: "https://i.pravatar.cc/300?img=45",
            review:
                "Ranker platform ने मेरी preparation को बहुत easy और effective बना दिया। Teachers की explanation और content दोनों high quality हैं!",
            rating: 5,
        },
        {
            name: "Sneha Patel",
            role: "Aspirant",
            photo: "https://i.pravatar.cc/300?img=24",
            review:
                "Ranker platform ने मेरी preparation को बहुत easy और effective बना दिया। Teachers की explanation और content दोनों high quality हैं!",
            rating: 5,
        },
    ];

    useEffect(() => {
        const slider = document.querySelector(".review-slider");
        let scrollAmount = 0;

        const slideInterval = setInterval(() => {
            if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
                scrollAmount = 0;
            } else {
                scrollAmount += slider.clientWidth;
            }
            slider.scrollTo({ left: scrollAmount, behavior: "smooth" });
        }, 3000);

        return () => clearInterval(slideInterval);
    }, []);

    return (
        <section className="ftco-section py-5 scroll-reveal" style={{ marginTop: "60px" }}>

            <div className="container">

                <div className="text-center mb-5">
                    <h2 className="fw-bold" style={{ color: "white" }}>What Our Students Say</h2>
                    <p className="text-p" style={{ color: "white" }}>For every stage of your journey as a medical student</p>
                </div>

                <div
                    className="review-slider d-flex gap-4 pb-3 px-2"
                    style={{
                        overflow: "hidden",
                        scrollSnapType: "x mandatory",
                    }}
                >
                    {reviews.map((r, i) => (
                        <div
                            key={i}
                            className="review-card shadow"
                            style={{
                                minWidth: "300px",
                                maxWidth: "300px",
                                borderRadius: "18px",
                                background: "rgba(255,255,255,0.85)",
                                padding: "22px",
                                textAlign: "left",
                            }}
                        >

                            <img src={r.photo} className="review-photo" alt="student" />


                            <div className="review-content">
                                <h4 className="fw-bold mb-1">{r.name}</h4>
                                <p className="text-muted">{r.role}</p>

                                <div className="mb-2 stars" style={{ color: "#FFCC00", fontSize: "20px" }}>
                                    {"★".repeat(r.rating)}
                                    {"☆".repeat(5 - r.rating)}
                                </div>

                                <p className="text-dark">{r.review}</p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Studends;
