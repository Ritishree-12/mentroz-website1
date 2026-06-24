import React from "react";
import { Box, Card, CardContent, Typography, Grid, Button } from "@mui/material";

const careerResources = [
  {
    title: "Software Engineering",
    description: "Learn about career paths in software development, programming languages, and job roles.",
  },
  {
    title: "Data Science",
    description: "Explore data science, machine learning, and analytics for a thriving career.",
  },
  {
    title: "Digital Marketing",
    description: "Understand SEO, social media marketing, and content strategy for digital success.",
  },
  {
    title: "Cybersecurity",
    description: "Dive into ethical hacking, network security, and cyber defense strategies.",
  },
  {
    title: "Finance & Banking",
    description: "Discover career options in investment banking, financial analysis, and risk management.",
  },
  {
    title: "Graphic Design",
    description: "Learn about design principles, tools like Photoshop, and UI/UX career opportunities.",
  },
];

const CareerLibrary = () => {
  return (
    <Box sx={{ textAlign: "center", py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Career Library
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 3 }}>
        Explore different career paths and find what suits you best.
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {careerResources.map((career, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                p: 3,
                textAlign: "center",
                boxShadow: 4,
                minHeight: 250,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  {career.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                  {career.description}
                </Typography>
                <Button variant="contained" color="primary" size="small">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CareerLibrary;
