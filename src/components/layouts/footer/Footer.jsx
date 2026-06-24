import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "white",
        textAlign: "center",
        p: 2,
        position: "fixed",
        bottom: 0,
        width: "100%",
      }}
    >
    <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "center",
            flexWrap: "wrap",
            // mb: 1,
            // mt: 1,
          }}
        >
          <Typography component="span" sx={{ cursor: "pointer" }} onClick={() => navigate("/main-layout/book-session")}>
            Book Session
          </Typography>
          <Typography component="span" sx={{ cursor: "pointer" }} onClick={() => navigate("/main-layout/support")}>
            Help
          </Typography>
          <Typography component="span">
            <a
              href="https://www.mentroz.com"
              style={{ color: "inherit", textDecoration: "none" }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Website
            </a>
          </Typography>
        </Box>
      <Typography variant="body2" color="white">&copy; 2025 My Website</Typography>
    </Box>
  );
};

export default Footer;
