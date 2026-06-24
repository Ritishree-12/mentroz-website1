import React from "react";
import { useNavigate } from "react-router-dom";
import psy from "../../../assets/psy.png";

const Upskilled = () => {
  const navigate = useNavigate();

  const UpskilledOptions = [
    { id: 1, title: "1", description: "Unsure of which Upskilled path to take? Our Upskilled exploration services will help you identify your strengths...", bgColor: "#e4f0fe" },
    { id: 2, title: "2", description: "Analyze and interpret complex data.", bgColor: "#fef5e4" },
    { id: 3, title: "3", description: "Design intuitive user interfaces and experiences.", bgColor: "#f5f1ff" }
  ];

  const additionalUpskilledOptions = [
    { id: 4, title: "Lifeskills Session", img: psy, description: "Discover where your strengths and passions lie with our advanced Upskilled exploration service.", bgColor: "#f7d794", route: "/main-layout/life-skills" },
    { id: 5, title: "Employability Session", img: psy, description: "Explore a vast collection of Upskilled information with insights into 16 Upskilled clusters and over 3500 options.", bgColor: "#a29bfe", route: "/main-layout/emloyability" },
    
  ];

  return (
    <div className="career-container">
      <div className="card-container">
        {UpskilledOptions.map((option) => (
          <div key={option.id} className="career-card" style={{ backgroundColor: option.bgColor }}>
            <h3 style={{ fontWeight: "bold", textAlign: "left" }}>{option.title}</h3>
            <p style={{ textAlign: "left", fontSize: "12px" }}>{option.description}</p>
          </div>
        ))}
        {additionalUpskilledOptions.map((option) => (
          <div key={option.id} className="career-cards">
            <p style={{ fontWeight: "bold" }}>{option.title}</p>
            <img src={option.img} alt="Upskilled Option" className="career-image" />
            <p style={{ textAlign: "left", fontSize: "14px" }}>{option.description}</p>
            <button
              style={{ backgroundColor: "#4273d9", color: "#fff", cursor: "pointer" }}
              onClick={() => navigate(option.route)}
            >
              Access Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Upskilled;
