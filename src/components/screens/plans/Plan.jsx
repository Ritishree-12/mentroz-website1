import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import psy from "../../../assets/psy.png";

const Plan = () => {
  const navigate = useNavigate();
  const [featureAccess, setFeatureAccess] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const storeToken = useSelector((state) => state.auth.token);
  const userCode = useSelector((state) => state.auth.userCode);
  const subscriptionType = useSelector((state) => state.auth.subscriptionType);
  const subscriptionStartDate = useSelector((state) => state.auth.subscriptionStartDate);
  const subscriptionEndDate = useSelector((state) => state.auth.subscriptionEndDate);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await fetch(
          `https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/SubscriptionDetails?userCode=${userCode}&subscriptionId=2`,
          { headers: { Authorization: storeToken } }
        );

        const data = await response.json();
        if (data.statusCode === 200) {
          const subscriptionFeatures = data.data?.subscriptionFeatures || [];
          if (subscriptionFeatures.length > 0) {
            const features = subscriptionFeatures[0]?.features || [];
            const accessMap = {};
            features.forEach((feature) => {
              accessMap[feature.featureName] = feature.trialAvailability;
            });
            setFeatureAccess(accessMap);
          } else {
            setFeatureAccess({});
          }
        } else {
          console.error("Failed to fetch subscription details:", data.message);
        }
      } catch (error) {
        console.error("Error fetching subscription:", error);
      }
    };

    fetchSubscription();
  }, [storeToken, userCode]);

  const handleAccess = (featureName, route) => {
    if (subscriptionType === "FREE") {
      const restrictedFeatures = [
        "Psychometric Assessment",
        "Career Library",
        "Career Planner",
        "Best Match",
        "Career Tracker",
      ];

      if (restrictedFeatures.includes(featureName)) {
        setIsModalOpen(true); // Open the modal
      } else {
        if (subscriptionStartDate <= subscriptionEndDate) {
          navigate(route);
        } else {
          navigate(route);
        }
      }
    } else {
      navigate(route);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const careerOptions = [
    { id: 1, title: "Career Planner", featureName: "Career Planner", img: psy, route: "/main-layout/career-planner" },
    { id: 2, title: "Career Tracker", featureName: "Career Tracker", img: psy, route: "/main-layout/career-library" },
    { id: 3, title: "Expert Mentorship", featureName: "Expert Mentorship", img: psy, route: "/main-layout/expert-mentorship" },
    { id: 4, title: "Scholarship Assist", featureName: "Scholarship Assistance", img: psy, route: "/main-layout/scholarship" },
    { id: 5, title: "Entrance World", featureName: "Entrance World", img: psy, route: "/main-layout/entrance" },
    { id: 6, title: "Admission Assist", featureName: "Admission Assistance", img: psy, route: "/main-layout/admission-assist" },
    { id: 7, title: "Event Corner", featureName: "Event Corner", img: psy, route: "/main-layout/event-corner" },
  ];

  return (
    <div className="career-container">
      <div className="card-container">
        {careerOptions.map((option) => {
          const availability = featureAccess[option.featureName];

          return (
            <div key={option.id} className="career-cards">
              <p style={{ fontWeight: "bold" }}>{option.title}</p>
              <img src={option.img} alt="Career Option" className="career-image" />
              <button
                style={{
                  backgroundColor: availability === "✘" ? "#ccc" : "#4273d9",
                  color: "#fff",
                  cursor: availability === "✘" ? "not-allowed" : "pointer",
                }}
                disabled={availability === "✘"}
                onClick={() => handleAccess(option.featureName, option.route)}
              >
                {availability === "✘" ? "Upgrade Required" : "Access Now"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Modal Component */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Upgrade Required</h2>
            <p>You need to upgrade your plan to access this feature.</p>
            <button onClick={closeModal} className="close-btn">
              Close
            </button>
            <button className="upgrade-btn" onClick={() => navigate("/main-layout/subscription")}>Upgrade Now</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Plan;
