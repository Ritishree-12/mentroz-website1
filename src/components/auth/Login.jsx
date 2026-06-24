
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../features/authSlice"; // Ensure you import login action
import backgroundImg from "../../assets/backgroundblue.jpeg";
import companylogo from "../../assets/mentrozlogo (1).png";
import SignInimg from "../../assets/signinimg.png";
import "./Login.css";

const SignIn = () => {
  const [userCode, setUserCode] = useState("");
  const [credentials, setCredentials] = useState({ identifier: "", password: "" });
  const [contactNumber, setContactNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [step, setStep] = useState("phone");
  const [otpId, setOtpId] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  const isValidPhone = contactNumber.length === 10 && /^[0-9]+$/.test(contactNumber);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle Send OTP
  const handleSendOtp = async () => {
    if (!isChecked) {
      setOtpError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    if (!isValidPhone) {
      setOtpError("Please enter a valid 10-digit phone number.");
      return;
    }

    setOtpError("");

    try {
      const response = await fetch(
        "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contactNumber }),
        }
      );

      const data = await response.json();
      console.log("Send OTP Response:", data);
      console.log("Send OTP Response:", data.data.user.userCode);

      if (response.ok && data.status) {
        setUserCode(data.data.user.userCode);
        setOtpId(data.data.otpId);
        dispatch(login({ user: data.data.user, token: data.data.user.tokens, userCode: data.data.user.userCode }));

        setTimeout(() => {
          setStep("otp");
        }, 100);
      } else {
        setOtpError(data.message || "Failed to send OTP");
      }
    } catch (err) {
      setOtpError("Error sending OTP. Try again.");
    }
  };

  // Handle Verify OTP
  const handleVerifyOtp = async () => {
    if (!userCode || !otpId) {
      setOtpError("Invalid request. Please resend OTP.");
      return;
    }

    if (otp.length !== 6) {
      setOtpError("OTP must be 6 digits.");
      return;
    }

    const payload = { userCode, otp, otpId };

    try {
      const response = await fetch(
        "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/verifyOtp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      console.log("Verify OTP Response:", data);

      if (response.ok && data.status) {
        alert("OTP Verified!");
        navigate("/register", { state: { userCode } });
      } else {
        setOtpError(data.message || "Invalid OTP. Try again.");
      }
    } catch (err) {
      setOtpError("Error verifying OTP. Try again.");
    }
  };

  // Reset Form and Go Back
  const handleBack = () => {
    setContactNumber("");
    setOtp("");
    setStep("phone");
  };

  const goToPrivacyPolicy = () => {
    navigate("/privacy-policy");
  };

  return (
    <div className="maindiv">
      <div className="signin-container">
        <div className="left-div">
          <img src={backgroundImg} alt="Background" className="background-img" />
          <img src={SignInimg} alt="Sign In" className="signin-img" style={{ position: "absolute", }} />
          {/* iuhdiughfrhgj */}
        </div>
        <div className="right-div">
          <img src={companylogo} alt="Company Logo" className="company-logo" />

          <div className="welcometag">
            <span className="tag1">WELCOME</span>
            <span className="tag2">SCHOLAR</span>
          </div>

          {step === "phone" ? (
            <div className="space-y-4">
              <h2>What's Your Mobile Number?</h2>
              <div className="otp-form">
                <span>+91</span>
                <input
                  type="tel"
                  placeholder="Enter your 10-digit mobile number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                />
              </div>

              <div className="terms-container">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                />
                <label htmlFor="remember">
                  I agree to <a onClick={goToPrivacyPolicy}>Terms of Service</a> and{" "}
                  <a onClick={goToPrivacyPolicy}>Privacy Policy</a>
                </label>
              </div>


              <button
                disabled={!isValidPhone}
                className={`submit-otp ${isValidPhone ? "btm-active" : "btm-inactive"}`}
                onClick={handleSendOtp}
              >
                Continue
              </button>

              {otpError && <p className="error-message">{otpError}</p>}
            </div>
          ) : (
            <div className="verify-form">
              <div className="edit">
                <span>
                  Enter the OTP sent to {contactNumber} <a onClick={handleBack}>Edit</a>
                </span>
              </div>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <div className="edit">
                <span>
                  Didn't get OTP? <a onClick={handleSendOtp}>Resend OTP</a>
                </span>
              </div>
              <button className="verify-button" onClick={handleVerifyOtp}>
                Continue
              </button>

              {otpError && <p className="error-message">{otpError}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignIn;


