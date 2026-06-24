
import { Box, Button } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MultiStepForm.css";
import ParentsDetails from "./ParentsDetails";
import PersonalDetails from "./PersonalDetails";
import Subscription from "./Subscription";
import backgroundImage from "../../assets/backimg.jpg"; // Adjust path if needed
import { useSelector, useDispatch } from "react-redux";
import { setSubscriptionStartDate, setSubscriptionEndDate } from "../../features/authSlice";

const MultiStepForm = () => {
  const dispatch = useDispatch();

  const [fullName, setFullName] = useState("");
  const [step, setStep] = useState(1);
  const [formErrors, setFormErrors] = useState({});
  const [parentdata, setParentdata] = useState({
    fatherName: "",
    motherName: "",
    contactNumber: "",
    emailId: "",
    profession: ""
  });
  const today = new Date()
  const [subscription, setSubscription] = useState({
    subscriptionType: "",
    subscriptionStartDate: today.toISOString()
  });
  const [endDate, setEndDate] = useState('')

  const storeToken = useSelector((state) => state.auth.token);

  const [studentdata, setStudentdata] = useState({
    firstName: "",
    lastName: "",
    age: "",
    emailId: "",
    class: "",
    schoolType: "",
    school: "",
    subject: "",
    stream: "",
    passingYear: "",
    preparingFor: ""
  });

  const navigate = useNavigate();
  const location = useLocation(); // ✅ Correct way to get passed state
  const userCode = location.state?.userCode || "No Code"; // ✅ Retrieve userCode correctly


  const bgStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100vw",
    height: "100vh",
  };

  // Function to split full name
  const splitFullName = (fullName) => {
    const nameParts = fullName.trim().split(" ");
    return {
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" "),
    };
  };

  const handleChangefullname = (e) => {
    const fullNameValue = e.target.value;
    setFullName(fullNameValue);

    const { firstName, lastName } = splitFullName(fullNameValue);
    setStudentdata((prev) => ({
      ...prev,
      firstName,
      lastName
    }));
  };

  const validateForm = () => {
    let errors = {};

    if (step === 1) {
      if (!fullName) errors.fullName = "Full Name is required";
      if (!studentdata.age) errors.age = "Age is required";
      if (!studentdata.schoolType) errors.schoolType = "Please select an option";

      if (studentdata.schoolType === "school") {
        if (!studentdata.class) errors.class = "Class Name is required";
        if (!studentdata.school) errors.school = "School Name is required";
      }
      if (studentdata.schoolType === "college") {
        if (!studentdata.school) errors.school = "College Name is required";
        if (!studentdata.class) errors.class = "Major is required";
      }
      if (studentdata.schoolType === "university") {
        if (!studentdata.school) errors.school = "University Name is required";
        if (!studentdata.subject) errors.subject = "Degree Program is required";
      }
      if (studentdata.schoolType === "dropout") {
        if (!studentdata.school) errors.school = "Fill This Area";
        if (!studentdata.subject) errors.subject = "Fill This Area";
        if (!studentdata.passingYear) errors.passingYear = "Fill This Area";
        if (!studentdata.preparingFor) errors.preparingFor = "Fill This Area";
      }
    }

    if (step === 3 && subscription.subscriptionType === "") {
      errors.subscriptionType = "Subscription Type is required";
    }

    setFormErrors(errors);
    console.log(errors)
    return Object.keys(errors).length === 0;
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };
  const Nexttosubscription = () => {
    setStep((prev) => prev + 1);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "fullName") {
      handleChangefullname(e);
    } else {
      setStudentdata((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };
  const handleChangeparent = (event) => {
    const { name, value } = event.target;
    setParentdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // // Function to handle subscription selection from child component
  // const handleSubscriptionSubmit = (plan) => {
  //   setSubscription((prev) => ({
  //     ...prev,
  //     subscriptionType: plan
  //   }));
  // };

  // Log the updated state whenever it changes
  useEffect(() => {
    console.log("Updated Subscription:", subscription);
  }, [subscription]);



  //subscription data updated

  const HandleNexttosubscription = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      const payloadforuser = {
        ...subscription  // Merging student data
        // Dynamic userCode
      };
      try {

        const response = await fetch(
          `https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/editSubscriptionDetails?userCode=${userCode}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              'Authorization': storeToken
            },
            body: JSON.stringify(payloadforuser),
          });
        const data = await response.json();
        console.log("subscription Type", data);
        if (response.ok) {
          console.log("chikupadhi", data);
          setEndDate(data.data.subscriptionEndDate)
          console.log('sub end', data.data.subscriptionEndDate)
          setFormErrors({ success: "subscription type choosed by user" });
          alert("subscription details Updated Successfully")
          // dispatch(setSubscriptionStartDate(subscription.subscriptionStartDate));
          // dispatch(setSubscriptionEndDate(data.data.subscriptionEndDate));
          // setSubscription({
          //   subscriptionType: "",
          //   subscriptionStartDate: ""
          // });

          // Redirect after successful submission
        } else {
          setFormErrors({ apiError: data.message || "Something went wrong!" });
        }
        navigate("/main-layout")
      } catch (error) {
        setFormErrors({ apiError: "Error connecting to server." });
      }
    }
  }


  //student data Updated
  const handleNext = async (e) => {
    e.preventDefault();
    if (!studentdata.firstName.trim()) {
      setFormErrors({ firstName: "First name is required" });
      return;
    }
    if (validateForm()) {
      const payloadforuser = {
        updateFields: { ...studentdata }, // Merging student data
        userCode, // Dynamic userCode
      };
      try {
        console.log(payloadforuser)
        const response = await fetch(
          "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/updateStudent",
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payloadforuser),
          });
        const data = await response.json();
        console.log("saroj<<<<<<<padhi", data);
        if (response.ok) {
          console.log("chikupadhi", data);
          setFormErrors({ success: "User registered successfully!" });
          alert("Personal details Updated Successfully")
          setStudentdata();
          // Redirect after successful submission
        } else {
          setFormErrors({ apiError: data.message || "Something went wrong!" });
        }
        setStep((prev) => prev + 1);
      } catch (error) {
        setFormErrors({ apiError: "Error connecting to server." });
      }
    }
  }

  return (
    <div style={bgStyle}>
      <div className="container">
        <Box sx={{ p: 4, maxWidth: 1000, margin: "auto", textAlign: "center" }}>
          {step === 1 && (
            <PersonalDetails
              studentdata={studentdata}
              handleChange={handleChange}
              formErrors={formErrors}
            />
          )}
          {step === 2 && (
            <ParentsDetails
              parentdata={parentdata}
              userCode={userCode}
              handleChangeparent={handleChangeparent}
              formErrors={{ formErrors }}
            />

          )}
          {/* {step === 3 && (
            <Subscription
              subscription={subscription}
              // handleChange={ handleChangesubscription }
              onSubmit={handleSubscriptionSubmit}
              formErrors={formErrors}
            />
          )} */}

          <Box sx={{ mt: 3 }}>
            {step > 1 && (
              <Button onClick={handlePrev} variant="outlined" sx={{ mr: 2 }}>
                Previous
              </Button>
            )}
            {step < 3 ? (
              <Button
                onClick={(e) => {
                  if (step === 1) {
                    handleNext(e)
                  }
                  if (step === 2) {
                    Nexttosubscription(e)
                  }
                }}
                variant="contained"
              >
                Next
              </Button>
            ) : (
              <Button onClick={HandleNexttosubscription} variant="contained" color="success">
                Submit
              </Button>
            )}
          </Box>
        </Box>
      </div>
    </div>
  );
};

export default MultiStepForm;
