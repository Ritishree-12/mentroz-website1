import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

import rewardicon from "../../../components/image/reward.png";
import startupodisha from "../../../components/image/startup-and-odisha-combo.png";
import startupindia from "../../../components/image/startup-india-hub-logo-vector.png";

const awards = [
  {
    title:
      "Department of Promotion of Industry and Internal Trade (DPIIT)",
    logo: startupodisha,
  },
  {
    title: "Department of Higher Education - Government of Odisha",
    logo: startupindia,
  },
  {
    title: "Top 20 Emerging Start-Up of the Year 2024",
    logo: null,
  },
];

const AwardsRecognition = () => {
  return (
    <Box sx={{ py: 8, backgroundColor: "#f8fafc" }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h4"
            fontWeight={700}
            color="primary"
            gutterBottom
          >
            Awards & Recognition
          </Typography>

          <Box
            sx={{
              width: 80,
              height: 4,
              backgroundColor: "primary.main",
              mx: "auto",
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Cards */}
        <Grid container spacing={4}>
          {awards.map((award, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                elevation={3}
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box
                    display="flex"
                    alignItems="flex-start"
                    gap={2}
                    mb={3}
                  >
                    <Box
                      component="img"
                      src={rewardicon}
                      alt="Award"
                      sx={{
                        width: 50,
                        height: 50,
                        objectFit: "contain",
                      }}
                    />

                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color="text.primary"
                    >
                      {award.title}
                    </Typography>
                  </Box>

                  {/* {award.logo && (
                    <Box textAlign="center">
                      <Box
                        component="img"
                        src={award.logo}
                        alt="Recognition Logo"
                        sx={{
                          maxWidth: "180px",
                          maxHeight: 80,
                          objectFit: "contain",
                        }}
                      />
                    </Box>
                  )} */}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AwardsRecognition;