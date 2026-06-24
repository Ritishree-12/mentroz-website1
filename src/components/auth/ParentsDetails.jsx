// import React from "react";
// import { TextField, Box, Typography } from "@mui/material";

// const ParentsDetails = ({ formData, handleChange }) => {
//   return (
//     <Box>
//       <Typography variant="h6">Parents Details</Typography>
//       <TextField
//         fullWidth
//         margin="normal"
//         label="Parent Name"
//         name="parentName"
//         value={formData.parentName}
//         onChange={handleChange}
//       />
//       <TextField
//         fullWidth
//         margin="normal"
//         label="Parent Phone"
//         name="parentPhone"
//         value={formData.parentPhone}
//         onChange={handleChange}
//       />
//     </Box>
//   );
// };

// export default ParentsDetails;
import React, { useState } from "react";
import { Typography, TextField, InputAdornment, Box, Button } from "@mui/material";

const ParentsDetails = ({ parentdata, handleChangeparent, formErrors,userCode }) => {
  const [step, setStep] = useState("contactNumber");
  const [contactNumber, setcontactNumber] = useState(parentdata.contactNumber);
  const[userCodes,setuserCodes]=useState(userCode)
  const [otp, setOtp] = useState("");
  const [otpId, setOtpId] = useState(null);
  const [otpError, setOtpError] = useState("");
  const isValidcontactNumber = contactNumber.length === 10 && /^[0-9]+$/.test(contactNumber);
  const[fathersName,setFatherName]=useState("");
  const[mothersName,setMotherName]=useState("");
  const[emailId,setEmailId]=useState("");
  const[profession,setProfession]=useState("")


  // Send OTP Function
  const handleSendOtpToParent = async () => {
    setOtpError(""); // Clear previous errors



    try {
      const response = await fetch(
        "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/ParentSendOtp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contactNumber,userCode }),
        }
      );
      const data = await response.json();
      console.log("Send OTP Response:", data); // Log full response
      
      if (response.ok && data.status) {
        setOtpId(data.data.otpId);
        console.log("saroj")  // Store OTP ID
         // Store userCode
        setStep("otp"); // Move to OTP input step
      } else {
        setOtpError(data.message || "Failed to send OTP");
      }
    } catch (err) {
      setOtpError("Error sending OTP. Try again.");
    }
  };

  // Verify OTP Function
  const handleVerifyOtpForParent = async () => {
    if (!userCode || !otpId) {
      setOtpError("OTP ID or user code is missing. Please resend OTP.");
      return;
    }
    if (otp.length !== 6) {
      setOtpError("OTP must be 6 digits.");
      return;
    }

    const payload = {
      userCode: userCodes, // Ensure this is set
      otp: otp,
      otpId: otpId,
      contactNumber:contactNumber, 
    fathersName: fathersName,
    mothersName: mothersName,
    emailId:emailId ,
    profession:profession
    
      
      
      // Ensure this is set
    };
console.log('datata%%%%%%%%%%', payload.userCode)
    try {
      console.log(payload)
      const response = await fetch(
        "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/addParentDetails",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
console.log(data)
      if (response.ok && data.status) {
        console.log("sarojpadhhhhhhh",data)
        alert("OTP Verified!");
        setStep("next")
        return; // Move to the next step after successful OTP verification
      } else {
        setOtpError(data.message || "Invalid OTP. Try again.");
      }
    } catch (err) {
      setOtpError("Error verifying OTP. Try again.");
    }
  };

  return (
    <Box
    sx={{
      width:"100%",
      maxWidth:'600px',
      padding: { xs: 2, sm: 3, md: 4 },
      bgcolor: "rgb(235, 240, 253)",
      textAlign: "center",
      borderRadius: 2,
      boxShadow: 3,
      margin: "auto",
      // mt: 5,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height:"400px"
    }}
  >
    <Typography variant="h5" sx={{ mb: 2 }}>
      Parents Details
    </Typography>
  
    {/* Form Fields with Scroll */}
    <Box sx={{ overflowY: "auto", flexGrow: 1, pr: 1 }}>
      <TextField
        sx={inputStyles}
        fullWidth
        margin="normal"
        label="Father's Name"
        name="fatherName"
        required
        value={fathersName}
        onChange={(e) => setFatherName(e.target.value)}
      />
      <TextField
        sx={inputStyles}
        fullWidth
        margin="normal"
        label="Mother's Name"
        name="motherName"
        value={mothersName}
        onChange={(e) => setMotherName(e.target.value)}
      />
      <TextField
        sx={inputStyles}
        fullWidth
        margin="normal"
        label="Parent Email (Optional)"
        name="emailId"
        value={emailId}
        onChange={(e) => setEmailId(e.target.value)}
      />
      <TextField
        sx={inputStyles}
        fullWidth
        margin="normal"
        label="Parent Occupation"
        name="profession"
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
      />
  
      {step === "contactNumber" && (
        <Box>
          <TextField
            sx={inputStyles}
            fullWidth
            margin="normal"
            label="Parent Contact Number"
            variant="outlined"
            value={contactNumber}
            onChange={(e) => setcontactNumber(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start">+91</InputAdornment>,
            }}
          />
          <Button
            variant="contained"
            color="primary"
            disabled={!isValidcontactNumber}
            onClick={handleSendOtpToParent}
            sx={{ mt: 2 }}
          >
            Send OTP
          </Button>
        </Box>
      )}
  
      {step === "otp" && (
        <Box>
          <Typography sx={{ mb: 1 }}>
            Enter the OTP sent to {contactNumber}{" "}
            <a
              href="#"
              onClick={() => setStep("contactNumber")}
              style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
            >
              Edit
            </a>
          </Typography>
          <TextField
            fullWidth
            margin="normal"
            label="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            error={!!otpError}
            helperText={otpError}
          />
          <Typography sx={{ mt: 1 }}>
            Didn't get OTP?{" "}
            <a
              href="#"
              onClick={handleSendOtpToParent}
              style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
            >
              Resend OTP
            </a>
          </Typography>
          <Button
            variant="contained"
            color="primary"
            disabled={otp.length !== 6}
            onClick={handleVerifyOtpForParent}
            sx={{ mt: 2 }}
          >
            Verify OTP
          </Button>
        </Box>
      )}
    </Box>
  
    
  </Box>
  
  );
};

export default ParentsDetails; 

const inputStyles = {
  bgcolor: "white",
  borderRadius: 1,
  mb: 1,
  input: { color: "black" },
  "& .MuiInputBase-root": {
    height: { xs: 40, sm: 50, md: 60 },
  },
};