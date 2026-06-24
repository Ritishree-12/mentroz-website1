import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <Box
      id="formcontainer"
      sx={{
        py: { xs: 7, md: 10 },
        background:
          "linear-gradient(180deg, #f8fafc 0%, #eef4ff 100%)",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            border: "1px solid rgba(37, 99, 235, 0.12)",
            boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Grid container>
            <Grid
              item
              xs={12}
              md={5}
              sx={{
                p: { xs: 4, md: 5 },
                color: "#fff",
                background:
                  "linear-gradient(160deg, #0f172a 0%, #173a8f 52%, #2563eb 100%)",
              }}
            >
              <Typography
                variant="overline"
                sx={{ letterSpacing: 2, color: "rgba(255,255,255,0.72)" }}
              >
                Contact Mentroz
              </Typography>
              <Typography variant="h4" fontWeight={800} sx={{ mt: 1, mb: 2 }}>
                Start the conversation.
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.8)", mb: 4 }}>
                Share a few details and our team can guide you toward the right
                program, roadmap, or next step.
              </Typography>

              <Stack spacing={2.5}>
                <Box>
                  <Typography fontWeight={700}>Email</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.78)" }}>
                    support@mentroz.com
                  </Typography>
                </Box>
                <Box>
                  <Typography fontWeight={700}>Focus Areas</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.78)" }}>
                    Career guidance, planning, mentoring, and admissions support
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            <Grid item xs={12} md={7} sx={{ p: { xs: 4, md: 5 } }}>
              <Stack spacing={3} component="form" onSubmit={handleSubmit(onSubmit)}>
                <Box>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                    Enquiry Form
                  </Typography>
                  <Typography color="text.secondary">
                    We&apos;ll use this information to reach out with the most
                    relevant guidance.
                  </Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      placeholder="First Name"
                      error={Boolean(errors.firstName)}
                      helperText={
                        errors.firstName ? "Please check the First Name" : " "
                      }
                      {...register("firstName", {
                        required: true,
                        maxLength: 10,
                      })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      placeholder="Last Name"
                      error={Boolean(errors.lastName)}
                      helperText={
                        errors.lastName ? "Please check the Last Name" : " "
                      }
                      {...register("lastName", {
                        required: true,
                        maxLength: 10,
                      })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email"
                      placeholder="Email"
                      type="email"
                      error={Boolean(errors.email)}
                      helperText={errors.email ? "Please check the Email" : " "}
                      {...register("email", {
                        required: true,
                        pattern:
                          /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                      })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Password"
                      placeholder="Password"
                      type="password"
                      error={Boolean(errors.password)}
                      helperText={
                        errors.password ? "Please check the Password" : " "
                      }
                      {...register("password", {
                        required: true,
                        pattern: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,15}$/,
                      })}
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{
                    alignSelf: "flex-start",
                    px: 4,
                    py: 1.4,
                    borderRadius: 999,
                    textTransform: "none",
                    fontWeight: 700,
                    background:
                      "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                  }}
                >
                  Submit
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
