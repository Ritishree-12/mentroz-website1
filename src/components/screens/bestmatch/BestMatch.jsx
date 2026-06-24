import React, { useState, useEffect } from "react";
import axios from "axios";
import { Box, Paper, Typography, Button, Grid } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedCareerOption } from "../../../features/authSlice"
const BestMatch = () => {
  const [options, setOptions] = useState([]);
  const storeToken = useSelector((state) => state.auth.token);
  const userCode = useSelector((state) => state.auth.userCode);
  const dispatch = useDispatch();
  const selectedOption = useSelector((state) => state.auth.selectedCareerOption);

  console.log('best match', storeToken)
  console.log('best match userCode', userCode)

  const API_URL =
    "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/careerMatch/getCareerBestMatchById";

  useEffect(() => {
    const fetchCareerMatches = async () => {
      try {
        const response = await axios.get(`${API_URL}?userCode=${userCode}`, {
          headers: {
            Authorization: `Bearer ${storeToken}`,
          },
        });
        console.log("best matches", response.data)
        if (response.data.status === "1" && response.data.data) {
          const { top_choices = [], optional_choices = [], to_avoid_choices = [] } = response.data.data;

          const formattedOptions = [
            { id: 1, title: "Top Career Choices", details: Array.isArray(top_choices) ? top_choices.join(", ") : "No data" },
            { id: 2, title: "Optional Career Choices", details: Array.isArray(optional_choices) ? optional_choices.join(", ") : "No data" },
            { id: 3, title: "To Avoid Career Choices", details: Array.isArray(to_avoid_choices) ? to_avoid_choices.join(", ") : "No data" },
          ];

          setOptions(formattedOptions);
          localStorage.setItem("careerOptions", JSON.stringify(formattedOptions));
        } else {
          console.error("Invalid API response:", response.data);
        }
      } catch (error) {
        console.error("Error fetching career matches:", error);
      }
    };

    fetchCareerMatches();

  }, []);

  const handleOptionSelect = (option) => {
    dispatch(setSelectedCareerOption(option)); // Dispatch action to Redux
  };

  return (
    <Grid container spacing={3}>
      {/* Left - Options List */}
      <Grid item xs={12} md={6}>
        <Paper elevation={2} sx={{ p: 3, height: "300px" }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Select an Option
          </Typography>
          {options.map((option) => (
            <Button
              key={option.id}
              variant={selectedOption?.id === option.id ? "contained" : "outlined"}
              color="primary"
              fullWidth
              sx={{ mb: 2, textTransform: "none" }}
              onClick={() => handleOptionSelect(option)}
            >
              {option.title}
            </Button>
          ))}
        </Paper>
      </Grid>

      {/* Right - Selected Option Details */}
      <Grid item xs={12} md={6}>
        <Paper elevation={2} sx={{ p: 3, height: "300px" }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Selected Details
          </Typography>
          {selectedOption ? (
            <Box>
              <Typography fontWeight="bold" sx={{ fontSize: "16px" }}>
                {selectedOption.title}
              </Typography>
              <Typography color="textSecondary">{selectedOption.details}</Typography>
            </Box>
          ) : (
            <Typography color="textSecondary">Please select an option</Typography>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default BestMatch;
