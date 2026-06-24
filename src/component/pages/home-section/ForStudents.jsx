import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  CardMedia,
} from "@mui/material";
import student1 from "../../../components/image/Ellipse 135.png"
import student2 from "../../../components/image/Ellipse 133.png"
import student3 from "../../../components/image/Ellipse 134.png"

const students = [
  {
    image: student1,
    category: "Class 8-9",
    description:
      "Advanced assessment & personalised guidance to help you select the perfect stream and subjects that align you with the right careers.",
  },
  {
    image: student2,
    category: "Class 10-12",
    description:
      "Advanced assessment & personalised guidance to help you select the perfect stream and subjects that align you with the right careers.",
  },
  {
    image: student3,
    category: "Graduates",
    description:
      "Advanced assessment & personalised guidance to help you select the perfect stream and subjects that align you with the right careers.",
  },
];

export default function ForStudents() {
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
            For Students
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
          {students.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="240"
                  image={item.image}
                  alt={item.category}
                />

                <CardContent>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    gutterBottom
                    color="primary"
                  >
                    {item.category}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    <strong>Stream & Subject Selection - </strong>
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