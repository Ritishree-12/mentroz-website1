import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./career.css";
import psy from "../../../assets/psy.png";

const Career = () => {
  const navigate = useNavigate();
  const subscriptionType = useSelector((state) => state.auth.subscriptionType);
  const [showModal, setShowModal] = useState(false);

  const careerOptions = [
    { id: 1, title: "1", description: "Unsure of which career path to take? Our career exploration services will help you identify your strengths...", bgColor: "#e4f0fe" },
    { id: 2, title: "2", description: "Analyze and interpret complex data.", bgColor: "#fef5e4" },
    { id: 3, title: "3", description: "Design intuitive user interfaces and experiences.", bgColor: "#f5f1ff" }
  ];

  const additionalCareerOptions = [
    { id: 4, title: "Psychometric Assessment", img: psy, description: "Discover where your strengths and passions lie with our advanced career exploration service.", bgColor: "#f7d794", route: "/main-layout/psychometric" },
    { id: 5, title: "Career Library", img: psy, description: "Explore a vast collection of career information with insights into 16 career clusters and over 3500 options.", bgColor: "#a29bfe", route: "/main-layout/career-library" },
    { id: 6, title: "Best Match", img: psy, description: "This personalized session ensures clarity and provides guidance on the next steps after completion of the assessment.", bgColor: "#fd79a8", route: "/main-layout/bestmatch" }
  ];

  const handleAccess = (route) => {
    if (subscriptionType === "PAID") {
      navigate(route);
    } else {
      setShowModal(true);
    }
  };

  return (
    <div className="career-container">
      <div className="card-container">
        {careerOptions.map((option) => (
          <div key={option.id} className="career-card" style={{ backgroundColor: option.bgColor }}>
            <h3 style={{ fontWeight: "bold", textAlign: "left" }}>{option.title}</h3>
            <p style={{ textAlign: "left", fontSize: "12px" }}>{option.description}</p>
          </div>
        ))}

        {additionalCareerOptions.map((option) => (
          <div key={option.id} className="career-cards">
            <p style={{ fontWeight: "bold" }}>{option.title}</p>
            <img src={option.img} alt="Career Option" className="career-image" />
            <p style={{ textAlign: "left", fontSize: "14px" }}>{option.description}</p>
            
            <button
              style={{ backgroundColor: "#4273d9", color: "#fff", cursor: "pointer" }}
              onClick={() => handleAccess(option.route)}
            >
              Access Now
            </button>
          </div>
        ))}
      </div>

      {/* Premium Access Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Upgrade to Premium</h2>
            <p>This feature is available only for premium users. Upgrade now to access exclusive content!</p>
            <div className="modal-buttons">
              <button className="close-btn" onClick={() => setShowModal(false)}>Close</button>
              <button className="upgrade-btn" onClick={() => navigate("/main-layout/subscription")}>Upgrade Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Career;
