import React, { useState, useEffect } from "react";
import { Grid, Card, CardContent, Typography, Box, CircularProgress, TextField } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";

const API_URL = "https://mentroz-node-stage-env-vsfli.ondigitalocean.app/v1/career_planner/getCareerPlanner";

const CareerPlanner = () => {
  const [selectedYear, setSelectedYear] = useState(null);
  const [careerData, setCareerData] = useState({});
  const [years, setYears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const storeToken = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            "Authorization":storeToken,
            "Content-Type": "application/json",
          },
        });
        const result = await response.json();
        console.log('Career Planner',result)
        if (result.status === "1") {
          const uniqueYears = [...new Set(result.data.map((item) => item.year))];
          setYears(uniqueYears.sort());
        } else {
          setError("Failed to fetch years");
        }
      } catch (err) {
        setError("Error fetching years");
      }
    };
    fetchYears();
  }, []);

  const fetchCareerData = async (year) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          "Authorization":storeToken,
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      if (result.status === "1") {
        const filteredData = result.data.find((item) => item.year === String(year));
        setCareerData(filteredData || {});
      } else {
        setError("Failed to fetch career planner data");
      }
    } catch (err) {
      setError("Error fetching data");
    }
    setLoading(false);
  };

  const handleYearClick = (year) => {
    setSelectedYear(year);
    fetchCareerData(year);
  };

  return (
    <Box sx={{ textAlign: "center", p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Career Planner
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 3 }}>
        Select a year to view career planning details.
      </Typography>

      {/* Grid Layout for Cards */}
      <Grid container spacing={2} justifyContent="center">
        {years.map((year) => (
          <Grid item key={year}>
            <Card
              sx={{
                width:'100px',
                height:'40px',
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 3,
                cursor: "pointer",
                boxShadow: 2,
                transition: "0.3s",
                "&:hover": { boxShadow: 4, backgroundColor: "#dfe6e9" },
              }}
              onClick={() => handleYearClick(year)}
            >
              <CardContent sx={{ p: 1 }}>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  {year}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Display Career Details */}
      {selectedYear && (
        <Box sx={{ mt: 4, p: 3, maxWidth: 700, mx: "auto", boxShadow: 4, borderRadius: 2 }}>
          <Typography sx={{fontSize:"22px"}}>Career Plan For</Typography>
          <Typography sx={{fontSize:"22px", color:"#3562fd"}}> {selectedYear}</Typography>
          {loading ? (
            <CircularProgress sx={{ mt: 2 }} />
          ) : error ? (
            <Typography variant="body1" color="error">{error}</Typography>
          ) : (
            <Box sx={{ mt: 2, textAlign: "left" }}>
              <Typography variant="body1"><strong>Career Goal:</strong> {careerData.career_goal || "N/A"}</Typography>
              <Typography variant="body1"><strong>Courses:</strong> {careerData.courses || "N/A"}</Typography>
              <Typography variant="body1"><strong>Institute:</strong> {careerData.institute || "N/A"}</Typography>
              <Typography variant="body1"><strong>Scholarship:</strong> {careerData.scholarship || "N/A"}</Typography>
              <Typography variant="body1"><strong>Entrance:</strong> {careerData.entrance || "N/A"}</Typography>
              <Typography variant="body1"><strong>Extra Curricular Activities:</strong> {careerData.extra_curricular_activities || "N/A"}</Typography>
              <Typography variant="body1"><strong>Skills:</strong> {careerData.skills || "N/A"}</Typography>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default CareerPlanner;