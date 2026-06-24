import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

import instimg1 from "../../../components/image/Rectangle 514.png";
import instimg2 from "../../../components/image/Rectangle 515.png";
import instimg3 from "../../../components/image/Rectangle 516 (2).png";

const institutions = [
  {
    image: instimg1,
    title: "Career Lab",
    description:
      "We set up career labs in alignment with NEP 2020 at institutions to give exposure and practical skills right from institutions to accelerate career growth.",
  },
  {
    image: instimg2,
    title: "Awareness & Sessions",
    description:
      "Regular career programs, life skill development activities, and employability sessions to prepare students for future opportunities.",
  },
  {
    image: instimg3,
    title: "Virtual Counselling Cell",
    description:
      "We set up career labs in alignment with NEP 2020 at institutions to give exposure and practical skills right from institutions to accelerate career growth.",
  },
];

export default function ForInstitutions() {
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
            For Institutions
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

        {/* Cards */}
        <Grid container spacing={4}>
          {institutions.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={item.image}
                  alt={item.title}
                  sx={{
                    objectFit: "cover",
                  }}
                />

                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    gutterBottom
                    color="primary"
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    lineHeight={1.8}
                  >
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}