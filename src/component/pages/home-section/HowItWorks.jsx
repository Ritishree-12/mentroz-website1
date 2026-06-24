import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import programimg1 from "../../../components/image/Questions-cuate 1.png"
import programimg2 from "../../../components/image/Schedule-cuate 1 (1).png"
import programimg3 from "../../../components/image/Growth analytics-cuate 1.png"
import programimg4 from "../../../components/image/Mind map-cuate 1.png"
import programimg5 from "../../../components/image/Winners-cuate 1.png"

const timelineData = [
  {
    title: "How It Works",
    image: programimg1,
    text: "After report interpretation meeting, the counselor makes a thorough plan with short milestones to meet the desired career goal. Mentroz too keep a continous track of the milestone achievements guiding towards sure shot success",
  },
  {
    title: "Plan",
    image: programimg2,
    text: "After report interpretation meeting, the counselor makes a thorough plan with short milestones to meet the desired career goal. Mentroz too keep a continous track of the milestone achievements guiding towards sure shot success",
  },
  {
    title: "Track & Mentored",
    image: programimg3,
    text: "Mentroz continuously tracks progress and provides mentoring support to help students move confidently towards their goals.",
  },
  {
    title: "Understand",
    image: programimg4,
    text: "Students understand their interests, strengths, and suitable career paths through expert guidance.",
  },
  {
    title: "Win & Excel",
    image: programimg5,
    text: "With proper planning, tracking, and mentoring, students can achieve their career goals successfully.",
  },
];

export default function HowItWorks() {
  return (
    <Box sx={{ py: 8, bgcolor: "#fff", overflow: "hidden" }}>
        
      <Container maxWidth="lg">
        {timelineData.map((item, index) => {
          const isLeft = index % 2 === 0;

          return (
            <Box
              key={index}
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
                mb: { xs: 6, md: 8 },
                flexDirection: {
                  xs: "column",
                  md: isLeft ? "row" : "row-reverse",
                },
              }}
            >
              {/* Text */}
              <Box
                sx={{
                  width: { xs: "100%", md: "48%" },
                  pl: { xs: 0, md: isLeft ? 8 : 0 },
                  pr: { xs: 0, md: !isLeft ? 8 : 0 },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: "#3f73e0",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: 2,
                    mb: 3,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "16px", md: "20px" },
                    lineHeight: 1.45,
                    color: "#111",
                    maxWidth: 520,
                  }}
                >
                  {item.text}
                </Typography>
              </Box>

              {/* Image */}
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                  width: { xs: "85%", sm: 320, md: 300 },
                  height: "auto",
                  objectFit: "contain",
                }}
              />

              {/* Curved arrow / line */}
              {index !== timelineData.length - 1 && (
                <Box
                  sx={{
                    position: "absolute",
                    left: isLeft ? { md: 0 } : "auto",
                    right: !isLeft ? { md: 0 } : "auto",
                    bottom: { md: -95 },
                    display: { xs: "none", md: "block" },
                    width: 170,
                    height: 160,
                    borderLeft: isLeft ? "6px solid #3f73e0" : "none",
                    borderRight: !isLeft ? "6px solid #3f73e0" : "none",
                    borderBottom: "6px solid #3f73e0",
                    borderRadius: isLeft
                      ? "0 0 0 90px"
                      : "0 0 90px 0",
                    opacity: 0.95,
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: -18,
                      left: isLeft ? -13 : "auto",
                      right: !isLeft ? -13 : "auto",
                      width: 24,
                      height: 24,
                      bgcolor: "#3f73e0",
                      borderRadius: "50%",
                    }}
                  />
                </Box>
              )}
            </Box>
          );
        })}
      </Container>
    </Box>
  );
}