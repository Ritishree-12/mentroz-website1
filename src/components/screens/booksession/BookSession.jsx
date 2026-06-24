import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardActions, Typography, Button, TextField, Box } from "@mui/material";
import { useSelector} from "react-redux";

const API_BASE_URL = "https://mentroz-node-stage-env-vsfli.ondigitalocean.app";

const BookSession = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [sessionLink, setSessionLink] = useState(localStorage.getItem("sessionLink") || "");
  const [requested, setRequested] = useState(localStorage.getItem("requested") === "true");
  const [scheduledDate, setScheduledDate] = useState(null);
  const [message, setMessage] = useState("Your requested session has been received. The updated date and time will be scheduled soon."); // Default message
  const storeToken = useSelector((state) => state.auth.token);
  console.log('token coupen code', storeToken)
  useEffect(() => {
    fetchScheduledSession();
  }, []);

  const handleRequest = async () => {
    if (date && time) {
      try {
        const response = await fetch(`${API_BASE_URL}/v1/generSession/addGeneralSession`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: storeToken,
          },
          body: JSON.stringify({ requestedDate: `${date}T${time}:00Z` }),
        });

        const data = await response.json();
        console.log("Booking response:", data);

        if (response.ok) {
          setRequested(true);
          localStorage.setItem("requested", "true");
          fetchScheduledSession();
        } else {
          alert(`Error: ${data.message}`);
        }
      } catch (error) {
        console.error("Booking error:", error);
        alert("Failed to book session.");
      }
    }
  };

  const fetchScheduledSession = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/generSession/getGeneralSessionById`, {
        headers: { Authorization: storeToken},
      });

      const data = await response.json();
      console.log("Session data:", data);

      if (response.ok && data?.data?.length > 0) {
        const session = data.data[0]; // Assuming only one session is retrieved
        const sessionDate = new Date(session.scheduledDate);

        if (sessionDate.getTime() > 0) {
          setScheduledDate(sessionDate);
          setMessage(sessionDate.toLocaleString()); // Update message with scheduled date
        }

        setSessionLink(session.meetingLink);
        setRequested(true);

        localStorage.setItem("scheduledDate", sessionDate.toISOString());
        localStorage.setItem("sessionLink", session.meetingLink);
        localStorage.setItem("requested", "true");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to fetch scheduled session.");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(sessionLink);
    alert("Session link copied to clipboard!");
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center">
      <Card sx={{ width: 400, p: 2, boxShadow: 3 }}>
        <CardHeader title="Book a Session" sx={{ textAlign: "center" }} />
        <CardContent>
          {!requested ? (
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="Select Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <TextField
                label="Select Time"
                type="time"
                InputLabelProps={{ shrink: true }}
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              <Button variant="contained" onClick={handleRequest} disabled={requested}>
                {requested ? "Session Requested" : "Book Session"}
              </Button>
            </Box>
          ) : (
            <Box textAlign="center">
              <Typography variant="h6" gutterBottom>
                Session Scheduled
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {message}
              </Typography>
              {scheduledDate && (
                <>
                <Box sx={{display:"flex", justifyContent:"space-around"}}>

                  <Button variant="contained" sx={{ mt: 2 }} onClick={handleCopyLink}>
                    Copy Link
                  </Button>
                  <Button variant="contained" sx={{ mt: 2 }} href={sessionLink} target="_blank">
                    Join Now
                  </Button>
                                    
                </Box>
                </>
              )}
            </Box>
          )}
        </CardContent>
        <CardActions sx={{ justifyContent: "center", pt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Please wait for the scheduled time to join.
          </Typography>
        </CardActions>
      </Card>
    </Box>
  );
};

export default BookSession;
