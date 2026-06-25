import React from "react";
import { Box, Button, Container, Typography,Stack } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { keyframes } from "@emotion/react";
import mainimg from "../../../components/image/Group 1879.png";

const imageFloat = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const revealUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const revealRight = keyframes`
  from { opacity: 0; transform: translateX(32px); }
  to { opacity: 1; transform: translateX(0); }
`;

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
         "linear-gradient(135deg, #0f172a 0%, #173a8f 55%, #2563eb 100%)",
      }}
    >
   

      <Container
        maxWidth="xl"
        sx={{ position: "relative", zIndex: 1, px: { xs: 3, md: 6 } }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(420px, 1.05fr) minmax(420px, 1fr)" },
            alignItems: "center",
            gap: { xs: 5, md: 2 },
            // minHeight: { xs: "auto", md: "calc(100vh - 90px)" },
            // py: { xs: 8, md: 6 },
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
              {/* {stats.map((item) => (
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
              ))} */}
            </Stack>
          </Box>

          <Box
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
              alignItems: "center",
              minHeight: { xs: 340, sm: 420, md: 620 },
              animation: `${revealRight} 0.8s 0.15s ease both`,
            }}
          >
            <Box
              component="img"
              src={mainimg}
              alt="Students and learning moments collage"
              sx={{
                width: { xs: "100%", sm: 460, md: 700, lg: 760 },
                maxWidth: "100%",
                // height: "auto",
                objectFit: "contain",
                objectPosition: "right center",
                display: "block",
                mr: { xs: 0, md: -6, lg: -10 },
                filter: "drop-shadow(0 24px 40px rgba(23, 37, 84, 0.12))",
                animation: `${imageFloat} 5.2s ease-in-out infinite`,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
