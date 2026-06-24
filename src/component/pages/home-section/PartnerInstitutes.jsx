import React, { useEffect, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
} from "@mui/material";

import Pimg1 from "../../../components/image/images.png";
import Pimg2 from "../../../components/image/gita auto img.jpeg";
import Pimg3 from "../../../components/image/CVRCOE.webp";
import Pimg4 from "../../../components/image/1719258088920.jpeg";
import Pimg5 from "../../../components/image/higher-edu-odisha-removebg-preview.png";
import Pimg6 from "../../../components/image/edu-tamilnadu-removebg-preview.png";

const partners = [Pimg1, Pimg2, Pimg3, Pimg4, Pimg5, Pimg6];

export default function PartnerInstitutes() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;

    const interval = setInterval(() => {
      if (!container) return;

      // Reset when halfway through (because logos are duplicated)
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += 1;
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        py: 8,
        backgroundColor: "#f8fafc",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h4"
            fontWeight={700}
            color="primary"
            gutterBottom
          >
            Partner Institutes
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
            scrollBehavior: "smooth",
          }}
        >
          {[...partners, ...partners].map((logo, index) => (
            <Paper
              key={index}
              elevation={3}
              sx={{
                minWidth: 220,
                height: 130,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 3,
                p: 2,
                flexShrink: 0,
                backgroundColor: "#fff",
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
                alt={`Partner ${index + 1}`}
                sx={{
                  maxWidth: "100%",
                  maxHeight: 80,
                  objectFit: "contain",
                }}
              />
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}