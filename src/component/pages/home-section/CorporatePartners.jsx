import React, { useEffect, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
} from "@mui/material";

import corpimg1 from "../../../components/image/companylogos/accenture-logo-removebg-preview.png"
import corpimg2 from "../../../components/image/companylogos/Amazon_logo.svg.png"
import corpimg3 from "../../../components/image/companylogos/Cognizant_logo_2022.svg.png"
import corpimg4 from "../../../components/image/companylogos/Flipkart-logo.png"
import corpimg5 from "../../../components/image/companylogos/Jio-Logo.png"
import corpimg6 from "../../../components/image/companylogos/microsoft logo.png"
import corpimg7 from "../../../components/image/companylogos/Myntra-Logo.jpg"
import corpimg8 from "../../../components/image/companylogos/Ola_Cabs_logo.svg.png"
import corpimg9 from "../../../components/image/companylogos/Visa_Inc._logo.svg.png"

const corporatePartners = [
  corpimg1,
  corpimg2,
  corpimg3,
  corpimg4,
  corpimg5,
  corpimg6,
  corpimg7,
  corpimg8,
  corpimg9,
];

export default function CorporatePartners() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;

    const interval = setInterval(() => {
      if (!container) return;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += 1;
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box py={8} bgcolor="#f8fafc">
      <Container maxWidth="lg">
        {/* Heading */}
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h4"
            fontWeight={700}
            color="primary"
            gutterBottom
          >
            Corporate Partners
          </Typography>

          <Box
            sx={{
              width: 80,
              height: 4,
              bgcolor: "primary.main",
              mx: "auto",
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Auto Scrolling Logos */}
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: 3,
            overflow: "hidden",
            py: 2,
          }}
        >
          {[...corporatePartners, ...corporatePartners].map(
            (logo, index) => (
              <Paper
                key={index}
                elevation={3}
                sx={{
                  minWidth: 200,
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 3,
                  p: 2,
                  flexShrink: 0,
                  transition: "all 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 8,
                  },
                }}
              >
                <Box
                  component="img"
                  src={logo}
                  alt={`Corporate Partner ${index + 1}`}
                  sx={{
                    maxWidth: "100%",
                    maxHeight: 70,
                    objectFit: "contain",
                  }}
                />
              </Paper>
            )
          )}
        </Box>
      </Container>
    </Box>
  );
}