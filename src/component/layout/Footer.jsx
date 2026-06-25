import React from "react";
import {
  Box,
  Container,
  Divider,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import {
  EmailOutlined,
  Facebook,
  Instagram,
  KeyboardArrowUp,
  Language,
  LinkedIn,
} from "@mui/icons-material";
import CompanyLogo from "../../assets/mentrozlogo.png";

const quickLinks = [
  { label: "Home", target: "top" },
  { label: "Programs", target: "programs" },
  { label: "How It Works", target: "how-it-works" },
  { label: "Contact", target: "footer-contact" },
];

const socialLinks = [
  { label: "Website", href: "https://www.mentroz.com", icon: <Language /> },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: <Instagram />,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: <Facebook />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: <LinkedIn />,
  },
];

const Footer = () => {
  const scrollToSection = (target) => {
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      id="footer-contact"
      sx={{
        mt: 6,
        color: "#fff",
        background:
          "linear-gradient(135deg, #0f172a 0%, #173a8f 55%, #2563eb 100%)",
          
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 5, md: 8 }}
          justifyContent="space-between"
        >
          <Box sx={{ maxWidth: 420 }}>
            <Box
              component="img"
              src={CompanyLogo}
              alt="Mentroz"
              sx={{
                width: 170,
                height: "auto",
                mb: 2,
                filter: "brightness(0) invert(1)",
              }}
            />
            <Typography sx={{ color: "rgba(255,255,255,0.78)", mb: 3 }}>
              Mentroz helps students move from uncertainty to clear, confident
              career decisions through expert guidance, planning, and mentoring.
            </Typography>

            <Stack direction="row" spacing={1}>
              {socialLinks.map((item) => (
                <IconButton
                  key={item.label}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  sx={{
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.22)",
                    bgcolor: "rgba(255,255,255,0.08)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.18)",
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Stack>
          </Box>

          <Stack spacing={1.5}>
            <Typography variant="h6" fontWeight={700}>
              Quick Links
            </Typography>
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                component="button"
                type="button"
                onClick={() => scrollToSection(item.target)}
                underline="none"
                sx={{
                  color: "rgba(255,255,255,0.78)",
                  textAlign: "left",
                  fontSize: "0.98rem",
                  "&:hover": { color: "#fff" },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>

          <Stack spacing={1.5} sx={{ maxWidth: 300 }}>
            <Typography variant="h6" fontWeight={700}>
              Contact
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.78)" }}>
              Ready to explore the right career path with confidence?
            </Typography>
            <Link
              href="mailto:support@mentroz.com"
              underline="none"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                color: "#fff",
              }}
            >
              <EmailOutlined fontSize="small" />
              support@mentroz.com
            </Link>
            <Link
              href="https://www.mentroz.com"
              target="_blank"
              rel="noreferrer"
              underline="hover"
              sx={{ color: "#bfdbfe", width: "fit-content" }}
            >
              Visit official website
            </Link>
          </Stack>
        </Stack>

        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.18)" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
        >
          <Typography sx={{ color: "rgba(255,255,255,0.72)" }}>
            © {new Date().getFullYear()} Mentroz. All rights reserved.
          </Typography>

          <Link
            component="button"
            type="button"
            onClick={() => scrollToSection("top")}
            underline="none"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: "#fff",
              fontWeight: 600,
            }}
          >
            Back to top
            <KeyboardArrowUp fontSize="small" />
          </Link>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
