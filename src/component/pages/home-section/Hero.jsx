import React from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { keyframes } from "@emotion/react";
import mainimage from "../../../components/image/Background.png";
import mainimg from "../../../components/image/Group 1879.png";

const orbFloatOne = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-20px, 30px); }
`;

const orbFloatTwo = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(25px, -20px); }
`;

const orbFloatThree = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-15px, 15px); }
`;

const imageFloat = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

const revealUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const revealRight = keyframes`
  from { opacity: 0; transform: translateX(32px); }
  to { opacity: 1; transform: translateX(0); }
`;

const stats = [
  { value: "10K+", label: "Students Placed" },
  { value: "95%", label: "Placement Rate" },
  { value: "500+", label: "Partner Companies" },
];

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #05132b 0%, #0a2347 50%, #051d3d 100%)",
      }}
    >
      <Box
        component="img"
        src={mainimage}
        alt=""
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.18,
          mixBlendMode: "luminosity",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(14, 165, 233, 0.12) 0%, transparent 70%)",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: -100,
          right: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          filter: "blur(80px)",
          bgcolor: "rgba(14, 165, 233, 0.15)",
          animation: `${orbFloatOne} 8s ease-in-out infinite`,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          bottom: "10%",
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          filter: "blur(80px)",
          bgcolor: "rgba(99, 102, 241, 0.12)",
          animation: `${orbFloatTwo} 10s ease-in-out infinite`,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "40%",
          right: "30%",
          width: 200,
          height: 200,
          borderRadius: "50%",
          filter: "blur(80px)",
          bgcolor: "rgba(251, 191, 36, 0.08)",
          animation: `${orbFloatThree} 6s ease-in-out infinite`,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            alignItems: "center",
            gap: { xs: 5, md: 6 },
            minHeight: { xs: "auto", md: "calc(100vh - 90px)" },
            py: { xs: 8, md: 10 },
          }}
        >
          <Box sx={{ animation: `${revealUp} 0.6s ease both` }}>
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                color: "#f0f6ff",
                fontSize: { xs: "2.5rem", md: "4rem" },
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Accelerating The Path
              <br />
              Towards{" "}
              <Box
                component="em"
                sx={{
                  fontStyle: "italic",
                  color: "transparent",
                  background:
                    "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                Assured
              </Box>
              <br />
              Career Success
            </Typography>

            <Typography
              sx={{
                maxWidth: 520,
                mb: 4,
                fontSize: { xs: "1rem", md: "1.08rem" },
                lineHeight: 1.8,
                color: "rgba(190, 210, 240, 0.78)",
              }}
            >
              Expert-led programs designed to bridge the gap between education
              and industry, empowering students with skills that matter.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 5 }}>
              <Button
                variant="contained"
                onClick={() => scrollToSection("formcontainer")}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 700,
                  background:
                    "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
                  boxShadow: "0 8px 32px rgba(14, 165, 233, 0.3)",
                }}
              >
                Enquire Now
              </Button>
              <Button
                variant="outlined"
                onClick={() => scrollToSection("programs")}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 600,
                  color: "#7dd3fc",
                  borderColor: "rgba(125, 211, 252, 0.3)",
                }}
              >
                Explore Programs
              </Button>
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2.5, sm: 3 }}
              divider={
                <Box
                  sx={{
                    width: { xs: "100%", sm: 1 },
                    height: { xs: 1, sm: "auto" },
                    bgcolor: "rgba(255,255,255,0.1)",
                  }}
                />
              }
              sx={{
                pt: 3,
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {stats.map((item) => (
                <Box key={item.label}>
                  <Typography
                    sx={{
                      color: "#f0f6ff",
                      fontSize: "1.8rem",
                      fontWeight: 800,
                      lineHeight: 1,
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      color: "rgba(150, 180, 220, 0.68)",
                      fontSize: "0.78rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          <Box
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              animation: `${revealRight} 0.8s 0.2s ease both`,
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                inset: -40,
                borderRadius: "50%",
                background:
                  "radial-gradient(ellipse, rgba(14, 165, 233, 0.15) 0%, transparent 70%)",
              }}
            />
            <Box
              component="img"
              src={mainimg}
              alt="Student career success"
              sx={{
                position: "relative",
                zIndex: 1,
                width: { xs: "88%", sm: 420, md: 520 },
                maxWidth: "100%",
                height: "auto",
                filter: "drop-shadow(0 30px 60px rgba(0, 0, 0, 0.5))",
                animation: `${imageFloat} 5s ease-in-out infinite`,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
