import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import CustomDrawer from "../../layouts/drawer/Drawer";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [step, setStep] = useState(1); // 1 = Student Details, 2 = Parents' Details
  const [showModal, setShowModal] = useState(false); // Modal state
  const storeToken = useSelector((state) => state.auth.token);
  const userCode = useSelector((state) => state.auth.userCode);
  console.log('usercode profile', userCode)

  const API_URL =
    "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/getStudentProfile";
  const UPDATE_API_URL =
    "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/updateStudent";
  const UPDATE_PARENT_API_URL =
    "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/users/editParentDetails"; // Placeholder for parent update

  // Fetch user profile data
  useEffect(() => {
    fetch(`${API_URL}?userCode=${userCode}`, {
      method: "GET",
      headers: {
        Authorization: storeToken,
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setUser({
          ...data.data,
          fullName: `${data.data.firstName || ""} ${data.data.lastName || ""}`.trim(),
        });
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [userCode, storeToken]);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "fullName") {
      const [firstName, ...lastName] = value.split(" ");
      setUser((prevUser) => ({
        ...prevUser,
        firstName: firstName || "",
        lastName: lastName.join(" ") || "",
        fullName: value,
      }));
    } else {
      setUser((prevUser) => ({
        ...prevUser,
        [name]: value,
      }));
    }
  };

  // Update Student Profile API Call
  const updateProfile = async () => {
    try {
      const updateData = {
        userCode,
        updateFields: {
          firstName: user.firstName,
          lastName: user.lastName,
          age: user.age,
          emailId: user.emailId,
          class: user.class,
          schoolType: user.schoolType,
          school: user.school,
          subject: user.subject,
        },
      };

      const response = await fetch(UPDATE_API_URL, {
        method: "PUT",
        headers: {
          Authorization: storeToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      const result = await response.json();
      console.log("Update Profile Response:", result);

      if (response.ok) {
        alert("Profile updated successfully!");
        setShowModal(false);
      } else {
        alert(result.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Something went wrong!");
    }
  };

  const updateParentsDetails = async () => {
    try {
      const updateData = {
        fathersName: user?.parentDetails?.fathersName || "",
        mothersName: user?.parentDetails?.mothersName || "",
        contactNumber: user?.parentDetails?.contactNumber || "",
        emailId: user?.parentDetails?.emailId || "",
        profession: user?.parentDetails?.profession || "",
      };

      console.log("Father Name:", updateData.fathersName); // Fixing incorrect variable

      const response = await fetch(`${UPDATE_PARENT_API_URL}?userCode=${userCode}`, {
        method: "PUT",
        headers: {
          Authorization: storeToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      const result = await response.json();
      console.log("Update Profile Response:", result);

      if (response.ok) {
        alert("Profile updated successfully!");
        setShowModal(false);
      } else {
        alert(result.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Something went wrong!");
    }
  };


  if (!user) return <h3>Loading...</h3>;
  return (
    <div style={styles.pageWrapper}>
      <div style={styles.stepper}>
        <div
          style={{ ...styles.step, backgroundColor: step === 1 ? "#007BFF" : "#ccc" }}
          onClick={() => setStep(1)}
        >
          Student Details
        </div>
        <div
          style={{ ...styles.step, backgroundColor: step === 2 ? "#007BFF" : "#ccc" }}
          onClick={() => setStep(2)}
        >
          Parents' Details
        </div>
      </div>
  
      <div style={styles.card}>
        {step === 1 ? (
          <>
            <h3>Student Details</h3>
            {["fullName", "age", "schoolType", "school", "class"].map((key) => (
              <div key={key} style={styles.row}>
                <label style={styles.label}>
                  {key.replace(/([A-Z])/g, " $1").trim()}:
                </label>
                <input type="text" name={key} value={user[key] || ""} readOnly style={styles.input} />
              </div>
            ))}
          </>
        ) : (
          <>
            <h3>Parents' Details</h3>
            {["fathersName", "mothersName", "contactNumber", "emailId", "profession"].map((key) => (
              <div key={key} style={styles.row}>
                <label style={styles.label}>
                  {key === "fathersName"
                    ? "Father's Name"
                    : key === "mothersName"
                      ? "Mother's Name"
                      : key.replace(/([A-Z])/g, " $1").trim()}
                  :
                </label>
  
                <input
                  type="text"
                  name={key}
                  value={user.parentDetails?.[key] || ""}
                  onChange={(e) => {
                    const { name, value } = e.target;
                    setUser((prevUser) => ({
                      ...prevUser,
                      parentDetails: {
                        ...prevUser.parentDetails,
                        [name]: value,
                      },
                    }));
                  }}
                  style={styles.input}
                />
              </div>
            ))}
          </>
        )}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button onClick={() => setShowModal(true)} style={styles.editButton}>
            Edit
          </button>
        </div>
      </div>
  
      {showModal && (
        <EditProfileModal
          user={user}
          handleChange={handleChange}
          updateProfile={updateProfile}
          updateParentsDetails={updateParentsDetails}
          closeModal={() => setShowModal(false)}
          step={step}
          setUser={setUser}
        />
      )}
    </div>
  );
  
};

// Modal Component
const EditProfileModal = ({ user, handleChange, updateProfile, updateParentsDetails, closeModal, step, setUser }) => {
  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h3>{step === 1 ? "Edit Student Profile" : "Edit Parents' Details"}</h3>
        {(step === 1 ? ["fullName", "age", "schoolType", "school", "class"] :
          ["fathersName", "mothersName", "contactNumber", "emailId", "profession"]
        ).map((key) => (
          <div key={key} style={styles.row}>
            <label style={styles.label}>
              {key === "fathersName"
                ? "Father's Name"
                : key === "mothersName"
                  ? "Mother's Name"
                  : key.replace(/([A-Z])/g, " $1").trim()}
              :</label>

            <input
              type="text"
              name={key}
              value={step === 1 ? user[key] || "" : user.parentDetails?.[key] || ""}
              onChange={(e) =>
                step === 1
                  ? handleChange(e)
                  : setUser((prevUser) => ({
                    ...prevUser,
                    parentDetails: { ...prevUser.parentDetails, [key]: e.target.value },
                  }))
              }
              style={styles.input}
            />
          </div>
        ))}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center" }}>
         <button onClick={closeModal}  style={{backgroundColor:"red", color:"white"}}>Cancel</button>
          <button onClick={step === 1 ? updateProfile : updateParentsDetails} style={{backgroundColor:"blue", color:"white"}} >Save</button>
         
        </div>

      </div>
    </div>
  );
};

export default Profile;

// Styles
const styles = {
  pageWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "30px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  stepper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  step: {
    padding: "10px 20px",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer",
    margin: "0 10px",
    fontWeight: "bold",
    transition: "0.3s",
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
    width: "600px",
    textAlign: "left",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  label: {
    fontWeight: "bold",
    flex: "1",
    textTransform: "capitalize",
  },
  input: {
    flex: "2",
    padding: "5px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  editButton: {
    marginTop: "10px",
    padding: "8px 12px",
    backgroundColor: "#28A745",
    color: "#fff",
    cursor: "pointer",
    width: "200px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

// Modal Styles
const modalStyles = {
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" },
  modal: { background: "#fff", padding: "20px", borderRadius: "8px", width: "600px" },
  closeButton: { marginTop: "10px", padding: "8px 12px", backgroundColor: "red", color: "#fff", cursor: "pointer", display: "block", width: "100%" },
};