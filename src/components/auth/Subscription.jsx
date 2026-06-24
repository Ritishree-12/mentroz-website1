import React, { useState } from "react";
import img1 from "../../assets/cross-logo.png";
import img2 from "../../assets/check-logo.png";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, } from "react-router-dom";
import "./Subscription.css"; 

import { setSubscriptionType} from "../../features/authSlice"; // Adjust the path as needed



const Subscription = ({ onSubmit }) => {

  const dispatch = useDispatch();

  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState("");
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [loading, setLoading] = useState(false);
  const [discountedAmount, setDiscountedAmount] = useState(null);
  const [remainingAmount, setRemainingAmount] = useState(null);

  // Retrieve token from Redux store
   const storeToken = useSelector((state) => state.auth.token);
  console.log('token coupen code', storeToken)

  const handleChangeSubscription = (event) => {
    const plan = event.target.value;
    setSelectedPlan(plan);
    setShowCoupon(plan === "PAID");
    setCouponCode("");
    setCouponApplied(null);
    setDiscountedAmount(null);
    setRemainingAmount(null);
  };

  const handleApplyCoupon = async () => {
    if (!couponCode) {
      alert("Please enter a coupon code.");
      return;
    }
  
    // Assuming selectedPlan determines the price, set totalAmount dynamically
    const totalAmount = selectedPlan === "PAID" ? 15000 : 0; // Change as per actual logic
  
    setLoading(true);
  
    try {
      const payload = {
        code: couponCode,  // Dynamically passing coupon code
        totalAmount: totalAmount,  // Dynamically passing total amount
      };
  
      console.log("Applying coupon with payload:", payload);
  
      const response = await axios.post(
        "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/coupon/applyCouponCode",
        payload,
        {
          headers: {
            Authorization: storeToken,
            "Content-Type": "application/json",
          },
        }
      );
  
      console.log("Coupon response:", response.data);
  
      if (response.data.status === "1") {
        setCouponApplied(true);
        setDiscountedAmount(response.data.data.discountedAmount);
        setRemainingAmount(response.data.data.reminingAmount);
        
      } else {
        setCouponApplied(false);
      }
    } catch (error) {
      console.error("Error validating coupon:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to apply coupon");
      setCouponApplied(false);
    }
  
    setLoading(false);
  };
  
  const loadRazorpay = async () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  
  const handleSubmit = async () => {
    if (!selectedPlan) {
      alert("Please select a subscription plan before submitting.");
      return;
    }
    dispatch(setSubscriptionType(selectedPlan));
    // dispatch(setSubscriptionStartDate());
    if (selectedPlan === "PAID") {
      const totalAmount = remainingAmount !== null ? remainingAmount : 15000;
  
      try {
        const isLoaded = await loadRazorpay();
        if (!isLoaded) {
          alert("Failed to load Razorpay SDK. Please refresh and try again.");
          return;
        }
  
        const orderResponse = await axios.post(
          "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/getOrder",
          { amount: totalAmount },
          {
            headers: {
              Authorization: storeToken,
              "Content-Type": "application/json",
            },
          }
        );
  
        const { orderId } = orderResponse.data;
  
        const options = {
          key: "rzp_live_KEJRxlEA1GBxME",
          amount: totalAmount * 100,
          currency: "INR",
          name: "Mentroz",
          description: "Subscription Payment",
          order_id: orderId,
          handler: function (response) {
            alert("Payment Successful!");
            navigate("/main-layout");
            console.log("Payment response:", response);
          },
          prefill: {
            name: "John Doe",
            email: "johndoe@example.com",
            contact: "9999999999",
          },
          theme: {
            color: "#3399cc",
          },
        };
  
        const rzp = new window.Razorpay(options);
        rzp.open();
      } catch (error) {
        console.error("Error initiating payment:", error.response?.data || error.message);
        alert("Failed to initiate payment. Please try again.");
      }
    } else {
      onSubmit(selectedPlan);
    }
  };
  
  const plans = [
    {
      title: "TRIAL",
      price: "FREE",
      duration: "FOR 7 DAYS",
      benefits: [false, false, false, false, false, "1", "7 Days", "7 Days", false, "7 Days", "2 Levels", "2 Levels"],
      value: "FREE",
    },
    {
      title: "PREMIUM",
      price: "INR 14999",
      duration: "FOR 365 DAYS",
      benefits: [true, true, true, true, true, "3", true, true, true, true, "All Levels", "All Levels"],
      value: "PAID",
    },
  ];

  return (
    <div className="subscription-content" >
      <div className="heading">CHOOSE A PLAN</div>
      <div className="subscription-table" >
        <div className="packages">
          <div className="subc-head">PACKAGES</div>
          {[
            "Psychometric Assessment",
            "Career Library",
            "Best Match",
            "Career Planner",
            "Career Tracker",
            "Expert Mentorship",
            "Scholarship Assistance",
            "Entrance World",
            "Admission Assistance",
            "Event Corner",
            "Life Skills",
            "Basic Employability",
          ].map((item, index) => (
            <div key={index} className="table-line small-box">
              {item}
            </div>
          ))}
          <button className="submit-button" onClick={handleSubmit}>
            Select
          </button>
        </div>

        {plans.map((plan, index) => (
          <div key={index} className={plan.value.toLowerCase()}>
            <div className={`subc-head ${plan.value.toLowerCase()}-title`}>
              <div className="headpart1">{plan.title}</div>
              <div className="headpart2">
                {plan.price}
                <div>{plan.duration}</div>
              </div>
            </div>

            {plan.benefits.map((benefit, idx) => (
              <div key={idx} className="table-line package-line">
                {typeof benefit === "boolean" ? (
                  <img src={benefit ? img2 : img1} alt="" width="12px" />
                ) : (
                  benefit
                )}
              </div>
            ))}

            <div className="btn-line">
              <label>
                <input
                  type="radio"
                  name="subscriptionType"
                  value={plan.value}
                  checked={selectedPlan === plan.value}
                  onChange={handleChangeSubscription}
                />
                Start
              </label>
            </div>
          </div>
        ))}
      </div>

      {showCoupon && (
        <div className="coupon-container">
          <input
            type="text"
            placeholder="Enter Coupon Code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />
          <button className="apply-button" onClick={handleApplyCoupon} disabled={loading}>
            {loading ? "Applying..." : "Apply"}
          </button>

          {couponApplied === true && (
            <p className="success-msg">
              ✅ Coupon Applied! Discounted ₹{discountedAmount}, Remaining ₹{remainingAmount}
            </p>
          )}
          {couponApplied === false && <p className="error-msg">❌ Invalid Coupon Code!</p>}
        </div>
      )}
    </div>
  );
};

export default Subscription;
