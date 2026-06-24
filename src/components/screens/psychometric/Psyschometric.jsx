import React, { useState, useEffect } from "react";
import axios from "axios";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { IconButton, Button, CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { setRequestedSchedule, setFinalSchedule } from "../../../features/authSlice";

const API_BASE_URL = "https://mentroz-node-stage-env-vsfli.ondigitalocean.app";

const Psychometric = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [isRequested, setIsRequested] = useState(false);
  const [loading, setLoading] = useState(false);
  const [meetingCompleted, setMeetingCompleted] = useState(false);

  const dispatch = useDispatch();
  const storeToken = useSelector((state) => state.auth.token);
  const requestedSchedule = useSelector((state) => state.auth.requestedSchedule);
  const finalSchedule = useSelector((state) => state.auth.finalSchedule);

  useEffect(() => {
    const savedRequestedSchedule = localStorage.getItem("requestedSchedule");
    if (savedRequestedSchedule) {
      dispatch(setRequestedSchedule(JSON.parse(savedRequestedSchedule)));
      setIsRequested(true);
    }
  }, [dispatch]);

  useEffect(() => {
    if (!requestedSchedule) return;

    setLoading(true);
    axios
      .get(`${API_BASE_URL}/v1/psychometric/getPsychometricsById`, {
        headers: { Authorization: `Bearer ${storeToken}` },
      })
      .then((response) => {
        dispatch(setFinalSchedule(response.data.data));

        // Check if meeting is completed
        if (response.data.data?.status === "completed") {
          setMeetingCompleted(true);
          setIsRequested(false); // Enable request button again
        }
      })
      .catch((error) => console.error("Error fetching final schedule:", error))
      .finally(() => setLoading(false));
  }, [requestedSchedule, dispatch, storeToken]);

  const formatDateTime = (isoString) => {
    if (!isoString) return "Not available";
    const dateObj = new Date(isoString);
    return {
      date: dateObj.toLocaleDateString("en-GB"),
      time: dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
    };
  };

  const handleRequestSchedule = async () => {
    if (!date || !time) {
      alert("Please select both date and time before requesting a schedule.");
      return;
    }

    const requestedDateTime = new Date(`${date}T${time}`).toISOString();

    try {
      setLoading(true);
      const response = await axios.post(
        `${API_BASE_URL}/v1/psychometric/addPsychometric`,
        { requestedDate: requestedDateTime },
        { headers: { Authorization: `Bearer ${storeToken}`, "Content-Type": "application/json" } }
      );

      dispatch(setRequestedSchedule(response.data.data));
      localStorage.setItem("requestedSchedule", JSON.stringify(response.data.data)); // Persist in localStorage
      setIsRequested(true);
      alert(`Schedule Requested:\nDate: ${new Date(requestedDateTime).toLocaleString()}`);
    } catch (error) {
      console.error("Error requesting schedule:", error);
      alert("Failed to request schedule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = () => {
    if (!finalSchedule?.file) {
      alert("No link available to copy.");
      return;
    }
    navigator.clipboard.writeText(finalSchedule.file);
    alert("Link copied to clipboard!");
  };

  const handleJoinNow = () => {
    if (!finalSchedule?.meetingLink) {
      alert("Meeting link is not available yet.");
      return;
    }
    window.open(finalSchedule.meetingLink, "_blank");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "20px", flexWrap: "wrap", maxWidth: "1100px", margin: "auto" }}>

      {/* Request Schedule Card */}
      <div style={{ background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0px 6px 15px rgba(0, 0, 0, 0.15)", textAlign: "center", flex: "1", maxWidth: "330px", minWidth: "280px", display: "flex", flexDirection: "column", opacity: isRequested && !meetingCompleted ? 0.5 : 1, pointerEvents: isRequested && !meetingCompleted ? "none" : "auto" }}>
        <h2 style={{ marginBottom: "10px", fontSize: "22px", color: "#4075dd" }}>Request Schedule</h2>
        <p>This assessment requires 45-60 minutes. Select a date & time.</p>

        <label style={{ display: "block", marginBottom: "15px", textAlign: "left" }}>
          Select Date:
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} disabled={isRequested && !meetingCompleted} />
        </label>

        <label style={{ display: "block", marginBottom: "20px", textAlign: "left" }}>
          Select Time:
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} disabled={isRequested && !meetingCompleted} />
        </label>

        <Button variant="contained" onClick={handleRequestSchedule} disabled={isRequested && !meetingCompleted}>Request Schedule</Button>
      </div>

      {/* Requested Schedule Card */}
      <div style={{ background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0px 6px 15px rgba(0, 0, 0, 0.15)", textAlign: "center", flex: "1", maxWidth: "330px", minWidth: "280px", display: "flex", flexDirection: "column" }}>
        <h2>Requested Schedule</h2>
        <p><strong>Date:</strong> {formatDateTime(requestedSchedule?.requestedDate).date}</p>
        <p><strong>Time:</strong> {formatDateTime(requestedSchedule?.requestedDate).time}</p>
      </div>

      {/* Final Schedule Card */}
      <div style={{ background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0px 6px 15px rgba(0, 0, 0, 0.15)", textAlign: "center", flex: "1", maxWidth: "330px", minWidth: "280px" }}>
        <h2>Final Schedule</h2>
        {loading ? <CircularProgress /> : (
          finalSchedule ? (
            <>
            <p>Updated Date : <strong>{formatDateTime(finalSchedule.scheduledDate).date}</strong></p>
            <p>Updated Time : <strong>{formatDateTime(finalSchedule.scheduledDate).time}</strong></p>
              {/* <p>{`Scheduled on ${formatDateTime(finalSchedule.scheduledDate).date} at ${formatDateTime(finalSchedule.scheduledDate).time}`}</p> */}
              {finalSchedule.status === "completed" ? <p style={{ color: "green" }}>Meeting Completed</p> : <p style={{ color: "red" }}>Meeting Pending</p>}
              <div style={{display:'flex', justifyContent:"space-between", marginTop:60}}>
                <Button onClick={handleCopyLink}><ContentCopyIcon />Copy Link</Button>
                <Button variant="contained" color="primary" onClick={handleJoinNow} disabled={finalSchedule.status === "completed"} >
                  Join Now
                </Button>
              </div>

            </>
          ) : (
            <p>Waiting for confirmation</p>
          )
        )}
      </div>

    </div>
  );
};

export default Psychometric;
