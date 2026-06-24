
import React from "react";
import { TextField, Box, Select, MenuItem, InputLabel, FormControl, Grid, Typography } from "@mui/material";

const PersonalDetails = ({ studentdata, handleChange, formErrors, fullName }) => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "600px",
        padding: { xs: 2, sm: 3, md: 4 },
        bgcolor: "rgb(235, 240, 253)",
        textAlign: "center",
        borderRadius: 2,
        boxShadow: 3,
        margin: "auto",
        mt: 5,
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Personal Details
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            required
            error={!!formErrors.fullName}
            helperText={formErrors.fullName}
            value={fullName}
            onChange={handleChange}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />
        </Grid>
        <Grid item xs={12} >
          <TextField
            fullWidth
            label="Enter your age"
            name="age"
            type="number"
            required
            error={!!formErrors.age}
            helperText={formErrors.age}
            value={studentdata.age}
            onChange={handleChange}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />
        </Grid>
        <Grid item xs={12} >
          <FormControl fullWidth error={!!formErrors.chooseCareer}>
            <InputLabel>Choose A Career</InputLabel>
            <Select
              name="schoolType"
              value={studentdata.schoolType}
              onChange={handleChange}
              sx={{ bgcolor: "white", borderRadius: 1 }}
            >
              <MenuItem value="">Select...</MenuItem>
              <MenuItem value="school">School</MenuItem>
              <MenuItem value="college">College</MenuItem>
              <MenuItem value="university">University</MenuItem>
              <MenuItem value="dropout">Dropout</MenuItem>
            </Select>
            {formErrors.chooseCareer && (
              <Typography color="error" variant="caption">
                {formErrors.chooseCareer}
              </Typography>
            )}
          </FormControl>
        </Grid>

        {studentdata.schoolType === "school" && (
          <>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="School Name"
                name="school"
                required
                error={!!formErrors.schoolName}
                helperText={formErrors.schoolName}
                value={studentdata.school}
                onChange={handleChange}
                sx={{ bgcolor: "white", borderRadius: 1 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Class"
                name="class"
                required
                error={!!formErrors.className}
                helperText={formErrors.className}
                value={studentdata.class}
                onChange={handleChange}
                sx={{ bgcolor: "white", borderRadius: 1 }}
              />
            </Grid>
          </>
        )}

        {studentdata.schoolType === "college" && (
          <>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="College Name"
                name="school"
                required
                error={!!formErrors.collegeName}
                helperText={formErrors.collegeName}
                value={studentdata.school}
                onChange={handleChange}
                sx={{ bgcolor: "white", borderRadius: 1 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Major"
                name="class"
                required
                error={!!formErrors.courseName}
                helperText={formErrors.courseName}
                value={studentdata.class}
                onChange={handleChange}
                sx={{ bgcolor: "white", borderRadius: 1 }}
              />
            </Grid>
          </>
        )}
      </Grid>
    </Box>
  );
};

export default PersonalDetails;

