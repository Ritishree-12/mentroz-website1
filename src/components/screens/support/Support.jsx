import React, { useState, useEffect } from "react";
import {
    Container,
    Typography,
    MenuItem,
    Select,
    TextField,
    Button,
    Modal,
    Box,
    CircularProgress,
    Paper,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const Support = () => {
    const [queryType, setQueryType] = useState("");
    const [summary, setSummary] = useState("");
    const [open, setOpen] = useState(false);
    const [submittedRequest, setSubmittedRequest] = useState(
        JSON.parse(localStorage.getItem("submittedRequest")) || null
    );
    const [loading, setLoading] = useState(false);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

    useEffect(() => {
        if (submittedRequest) {
            localStorage.setItem("submittedRequest", JSON.stringify(submittedRequest));
        }
    }, [submittedRequest]);

    const handleSubmit = async () => {
        if (!queryType || !summary) {
            alert("Please fill in all fields before submitting.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/support/addQuery",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer YOUR_AUTH_TOKEN`,
                    },
                    body: JSON.stringify({
                        queryType,
                        summary,
                    }),
                }
            );

            const data = await response.json();
            if (data.status === "1") {
                setSubmittedRequest({ queryType, summary });
                setOpen(true);
            } else {
                alert("Failed to submit request.");
            }
        } catch (error) {
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth={isSmallScreen ? "xs" : "sm"} sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant={isSmallScreen ? "h6" : "h5"} fontWeight="bold" gutterBottom>
                Help
            </Typography>

            <Select
                value={queryType}
                onChange={(e) => setQueryType(e.target.value)}
                displayEmpty
                fullWidth
                sx={{ bgcolor: "#f0f4f8", mb: 2, borderRadius: 2 }}
            >
                <MenuItem value="">Select Query Type</MenuItem>
                <MenuItem value="Payment">Payment</MenuItem>
                <MenuItem value="Courses">Courses</MenuItem>
                <MenuItem value="Onboarding">Onboarding</MenuItem>
            </Select>

            <TextField
                variant="outlined"
                fullWidth
                multiline
                rows={isSmallScreen ? 2 : 3}
                placeholder="Enter Summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                sx={{ bgcolor: "#f0f4f8", mb: 2, borderRadius: 2 }}
            />

            <Button
                variant="contained"
                fullWidth
                sx={{ bgcolor: "#2E5BFF", borderRadius: 2 }}
                onClick={handleSubmit}
                disabled={loading}
            >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Submit"}
            </Button>

            {submittedRequest && (
                <Paper
                    elevation={3}
                    sx={{
                        mt: 2,
                        p: 2,
                        textAlign: "left",
                        bgcolor: "#f9f9f9",
                        borderRadius: 2,
                        wordWrap: "break-word",
                        overflow: "hidden",
                        whiteSpace: "pre-line",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ textAlign: "center", color: "#4374dc" }}>
                        Your Submitted Request
                    </Typography>
                    <Typography>
                        <strong>Query Type:</strong> {submittedRequest.queryType}
                    </Typography>
                    <Typography sx={{ textAlign: "center", fontWeight: "bold" }}>Summary</Typography>
                    <Typography>
                        {submittedRequest.summary}
                    </Typography>
                </Paper>
            )}

            <Modal open={open} onClose={() => setOpen(false)}>
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        bgcolor: "white",
                        boxShadow: 24,
                        p: 4,
                        borderRadius: 2,
                        textAlign: "center",
                        width: isSmallScreen ? 250 : 300,
                    }}
                >
                    <Typography variant="h6" gutterBottom>
                        Request Sent Successfully!
                    </Typography>
                    <Typography variant="body1">
                        <strong>Query Type:</strong> {submittedRequest?.queryType}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Summary:</strong> {submittedRequest?.summary}
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{ mt: 2 }}
                        onClick={() => setOpen(false)}
                    >
                        OK
                    </Button>
                </Box>
            </Modal>
        </Container>
    );
};

export default Support;
