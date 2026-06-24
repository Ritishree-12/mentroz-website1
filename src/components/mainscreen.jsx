import * as React from 'react';
import { useEffect, useState, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import "./mainscreen.css"
import mainimage from "./image/Background.png"
import Companylogo from "./image/mentrozlogo (1).png"
import googleimg from "./image/googledownload.png"
import appleimg from "./image/appledownload.png"
import mainimg from "./image/Group 1879.png"
import iconimg1 from "./image/mortarboard-02.png"
import iconimg2 from "./image/building-05.png"
import iconimg3 from "./image/bank (1).png"
import rewardicon from "./image/reward.png"
import startupodisha from "./image/startup-and-odisha-combo.png"
import startupindia from "./image/startup-india-hub-logo-vector.png"
import student1 from "./image/Ellipse 135.png"
import student2 from "./image/Ellipse 133.png"
import student3 from "./image/Ellipse 134.png"
import Pimg1 from "./image/images.png"
import Pimg2 from "./image/gita auto img.jpeg"
import Pimg3 from "./image/CVRCOE.webp"
import Pimg4 from "./image/1719258088920.jpeg"
import Pimg5 from "./image/higher-edu-odisha-removebg-preview.png"
import Pimg6 from "./image/edu-tamilnadu-removebg-preview.png"
import instimg1 from "./image/Rectangle 514.png"
import instimg2 from "./image/Rectangle 515.png"
import instimg3 from "./image/Rectangle 516 (2).png"
import corpimg1 from "./image/companylogos/accenture-logo-removebg-preview.png"
import corpimg2 from "./image/companylogos/Amazon_logo.svg.png"
import corpimg3 from "./image/companylogos/Cognizant_logo_2022.svg.png"
import corpimg4 from "./image/companylogos/Flipkart-logo.png"
import corpimg5 from "./image/companylogos/Jio-Logo.png"
import corpimg6 from "./image/companylogos/microsoft logo.png"
import corpimg7 from "./image/companylogos/Myntra-Logo.jpg"
import corpimg8 from "./image/companylogos/Ola_Cabs_logo.svg.png"
import corpimg9 from "./image/companylogos/Visa_Inc._logo.svg.png"
import programimg1 from "./image/Questions-cuate 1.png"
import programimg2 from "./image/Schedule-cuate 1 (1).png"
import programimg3 from "./image/Growth analytics-cuate 1.png"
import programimg4 from "./image/Mind map-cuate 1.png"
import programimg5 from "./image/Winners-cuate 1.png"
import timelineimg1 from "./image/psycometric.png"
import timelineimg2 from "./image/career library.png"
import timelineimg3 from "./image/best match.png"
import timelineimg4 from "./image/career planer.png"
import timelineimg5 from "./image/tracker.png"
import timelineimg6 from "./image/mentorship.png"
import timelineimg7 from "./image/addmission assist.png"
import timelineimg8 from "./image/scholarship.png"
import timelineimg9 from "./image/entrance.png"
import timelineimg10 from "./image/class gallery.png"
import timelineimg11 from "./image/Events-cuate 1.png"
import timelineimg12 from "./image/Soft skills-cuate 1.png"
import timelineimg13 from "./image/Business merger-cuate 1.png"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import pic1 from "./image/my-pic.jpg"
import pic2 from "./image/sitasir.jpeg"
import pic3 from "./image/prakash bhai.jpg"
import pic4 from "./image/student (1).jpg"
import pic5 from "./image/student(2).jpg"
import pic6 from "./image/student (3).jpg"
import footerimg from "./image/companylogos/faq.png"


import { AppBar, Toolbar, Typography, Box, Button, Menu, MenuItem, IconButton, Drawer, List, ListItem, ListItemText, Divider } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
const MainUserscreen = () => {

    const [scrolled, setScrolled] = useState(false);
    const [rewardscrolled, setRewardScrolled] = useState(false);
    const [imgpopup, setImgpopup] = useState(false);
    const [timelineview, setTimelineview] = useState(false);

    const [anchorEl, setAnchorEl] = useState(null);
    const [menuType, setMenuType] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false); // State for mobile drawer
  
   const navigate=useNavigate()
    // Handle Scroll Effect
    useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > 100);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
    // Handle Dropdown Menu
    const handleMenuOpen = (event, type) => {
      setAnchorEl(event.currentTarget);
      setMenuType(type);
    };
  
    const handleMenuClose = () => {
      setAnchorEl(null);
      setMenuType("");
    };
  
    // Handle Mobile Drawer
    const handleDrawerToggle = () => {
      setMobileOpen(!mobileOpen);
    };






    useEffect(() => {
        const rewards = document.querySelector(".rewards");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        console.log(entry.isIntersecting)
                        setRewardScrolled(entry.isIntersecting)
                    }
                });
            },
            { threshold: 0.3 });
        if (rewards) observer.observe(rewards);
        return () => rewards && observer.unobserve(rewards);
    }, []);

    useEffect(() => {
        const images = document.querySelectorAll(".stu-img1, .stu-img2, .stu-img3");
        const viewer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setImgpopup(entry.isIntersecting)
                    }
                });
            },
            { threshold: 0.5 });
        images.forEach((img) => viewer.observe(img));
        return () => images.forEach((img) => viewer.unobserve(img));
    }, []);

    useEffect(() => {
        const events = document.querySelectorAll(".timeline__event");
        const checkScroll = () => {
            const triggerBottom = window.innerHeight * 0.8;
            events.forEach((event) => {
                const eventTop = event.getBoundingClientRect().top;
                if (eventTop < triggerBottom) {
                    setTimelineview(eventTop < triggerBottom)
                }
            });
        };
        window.addEventListener("scroll", checkScroll);
        checkScroll();
        return () => {
            window.removeEventListener("scroll", checkScroll);
        };
    }, []);

    useEffect(() => {
        const updateButtonLink = () => {
            const button = document.getElementById("login-icon");
            if (button) {
                button.href = window.innerWidth > 768
                    ? navigate('/login')
                    : "https://play.google.com/store/apps/details?id=com.mentroz.student&hl=en";
            }
        };

        updateButtonLink();
        window.addEventListener("resize", updateButtonLink);
        return () => window.removeEventListener("resize", updateButtonLink);
    }, []);

    const showContent = (contentId) => {
        document.querySelectorAll(".student-content, .resources-content").forEach(el => {
            el.style.opacity = "0";
            el.style.visibility = "hidden";
        });

        const content = document.getElementById(contentId);
        if (content) {
            content.style.opacity = "1";
            content.style.visibility = "visible";
        }
    };

    useEffect(() => {
        document.getElementById("studenttab")?.addEventListener("click", () => showContent("studentcontent"));
        document.getElementById("resourcestab")?.addEventListener("click", () => showContent("resourcescontent"));
    }, []);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            const tabs = ["studenttab", "resourcestab"];
            const contents = ["studentcontent", "resourcescontent"];

            const isInsideTab = tabs.some(tab => document.getElementById(tab)?.contains(event.target));
            const isInsideContent = contents.some(content => document.getElementById(content)?.contains(event.target));

            if (!isInsideTab && !isInsideContent) {
                contents.forEach(content => {
                    const element = document.getElementById(content);
                    if (element) {
                        element.style.opacity = "0";
                        element.style.visibility = "hidden";
                    }
                });
            }
        };

        document.querySelector("section")?.addEventListener("mouseover", handleOutsideClick);
        return () => document.querySelector("section")?.removeEventListener("mouseover", handleOutsideClick);
    }, []);

    const toggleText = (id, element) => {
        const moreText = document.getElementById(id);
        if (moreText) {
            if (moreText.style.display === "none" || moreText.style.display === "") {
                moreText.style.display = "inline";
                element.textContent = "Less Details";
            } else {
                moreText.style.display = "none";
                element.textContent = "More Details";
            }
        }
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const [startIndex, setStartIndex] = useState(0);
    const testimonials = document.querySelectorAll(".testimonial");

    const updateCarousel = () => {
        const carouselInner = document.getElementById("highlightsInner");
        if (carouselInner) {
            const offset = -startIndex * 320;
            carouselInner.style.transform = `translateX(${offset}px)`;
        }
    };

    useEffect(() => {
        updateCarousel();
    }, [startIndex]);

    const moveCarousel = (direction) => {
        if ((direction === 1 && startIndex < testimonials.length - 1) || (direction === -1 && startIndex > 0)) {
            setStartIndex(startIndex + direction);
        }
        updateCarousel();
    };
    return (
        <>
            {/* <nav className={ scrolled ? "scrolled fixed-top navbar navbar-expand-xl navbar-light" : "navbar navbar-expand-xl navbar-light" }>
                <div className="navbaritems">
                    <div className=" logo-div">
                        <img src={ companylogo } alt="" height="90px" width="165px" />
                    </div>


                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <div className="d-flex nav-items">
                            <div className="student-tab" id="studenttab">
                                For student
                                <span className="bi bi-chevron-down"></span>
                            </div>

                            <div onclick="scrollToSection('institution-section')" className="institute-tab" id="institutetab">
                                For Institution
                                <span className="bi bi-chevron-down"></span>
                            </div>
                            <div className="resource-tab" id="resourcestab">
                                Resources
                                <span className="bi bi-chevron-down"></span>
                            </div>
                        </div>
                        <div className="btn-bar">
                            <div className="cmp-email d-flex gap-3">
                                <span className="bi bi-envelope-at"></span>
                                <a>support@mentroz.com</a>
                            </div>
                            <div className="googleimg">
                                <a href="https://play.google.com/store/apps/details?id=com.mentroz.student&hl=en"
                                    target="_blank"><img src={ googleimg } alt="" height="36px" width="100%" /></a>
                            </div>
                            <div className="iphoneimg">
                                <img src={ appleimg } alt="" height="36px" width="100%" />
                            </div>
                            <a href="" id="login-icon">
                                <div className="login-icon">
                                    <span className="bi bi-person"></span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="content-container">
                    <div className="student-content " id="studentcontent">
                        <div className="student-container">
                            <div className="student-heading">CAREER EXCELLENCE PROGRAMS</div>
                            <div className="student-program">
                                <div><strong>className 8-9</strong> <span> Stream & Subject Selection</span></div>
                                <p> Advanced assessment & personalised guidance to help you select the perfect stream and
                                    subjects that align you to the right careers</p>
                                <a href="#">View Program Details &gt;</a>
                            </div>
                            <div className="student-program">
                                <div><strong>className 10-12</strong> <span> Career Selection & Planning</span></div>
                                <p>Expert guidance & 5-dimensional assessment to help you discover your perfect career and
                                    choose
                                    the right course and college.</p>
                                <a href="#">View Program Details &gt;</a>
                            </div>

                            <div className="student-program">
                                <div><strong>College and Graduates</strong> <span> Career Selection & Development</span></div>
                                <p>5-dimensional assessment & superior guidance to help you discover your perfect career and
                                    choose
                                    the best next step.</p>
                                <a href="#">View Program Details &gt;</a>
                            </div>
                        </div>
                    </div>
                    <div className="institution-content" id="institutioncontent">
                        <div className="student-container">
                            <div className="student-heading">CAREER EXCELLENCE PROGRAMS</div>


                        </div>

                    </div>
                    <div className="resources-content" id="resourcescontent">
                        <div className="student-container">
                            <div className="student-heading">CAREER EXCELLENCE PROGRAMS</div>
                        </div>
                    </div>
                </div>
            </nav> */}
            {/* Navbar */}
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: scrolled ? "#fff" : "transparent",
          color: scrolled ? "#000" : "#fff",
          boxShadow: scrolled ? 3 : 0,
          transition: "0.3s",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Hamburger Icon (Mobile Only) */}
          <IconButton sx={{ display: { xs: "block", md: "none" } }} onClick={handleDrawerToggle} color="inherit">
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Box component="img" src={Companylogo} alt="Company Logo" sx={{ height: 90, width: 165 }} />

          {/* Desktop Navigation Items */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 3 }}>
            <Button endIcon={<ExpandMoreIcon />} onClick={(e) => handleMenuOpen(e, "student")} sx={{ color: "black" }}>
              For Student
            </Button>
            <Button endIcon={<ExpandMoreIcon />} onClick={(e) => handleMenuOpen(e, "institution")} sx={{ color: "black" }}>
              For Institution
            </Button>
            <Button endIcon={<ExpandMoreIcon />} onClick={(e) => handleMenuOpen(e, "resources")} sx={{ color: "black" }}>
              Resources
            </Button>
          </Box>

          {/* Contact & App Store Links (Hidden on Mobile) */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 2 }}>
            <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              📧 <a href="mailto:support@mentroz.com" style={{ textDecoration: "none", color: "inherit" }}>support@mentroz.com</a>
            </Typography>
            <a href="https://play.google.com/store/apps/details?id=com.mentroz.student" target="_blank" rel="noopener noreferrer">
              <Box component="img" src={googleimg} alt="Google Play" sx={{ height: 36 }} />
            </a>
            <Box component="img" src={appleimg} alt="App Store" sx={{ height: 36 }} />
          </Box>

          {/* Login Icon */}
          <a href='/login'>
          <IconButton color="inherit" sx={{backgroundColor:'#4374DC'}} >
            <PersonIcon color='inherit' />
          </IconButton>
          </a>
         
        </Toolbar>
      </AppBar>

      {/* Dropdown Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        {menuType === "student" && (
          <>
            <MenuItem onClick={handleMenuClose}>Class 8-9: Stream & Subject Selection</MenuItem>
            <MenuItem onClick={handleMenuClose}>Class 10-12: Career Selection & Planning</MenuItem>
            <MenuItem onClick={handleMenuClose}>College Graduates: Career Development</MenuItem>
          </>
        )}
        {menuType === "institution" && (
          <>
            <MenuItem onClick={handleMenuClose}>Institution Program 1</MenuItem>
            <MenuItem onClick={handleMenuClose}>Institution Program 2</MenuItem>
          </>
        )}
        {menuType === "resources" && (
          <>
            <MenuItem onClick={handleMenuClose}>Resource 1</MenuItem>
            <MenuItem onClick={handleMenuClose}>Resource 2</MenuItem>
          </>
        )}
      </Menu>

      {/* Mobile Drawer Sidebar */}
      <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
        <Box sx={{ width: 250, p: 2 }}>
          {/* Close Button */}
          <IconButton onClick={handleDrawerToggle} sx={{ mb: 2 }}>
            <CloseIcon />
          </IconButton>

          {/* Mobile Navigation Links */}
          <List>
            <ListItem button onClick={handleMenuClose}>
              <ListItemText primary="For Student" />
            </ListItem>
            <Divider />
            <ListItem button onClick={handleMenuClose}>
              <ListItemText primary="For Institution" />
            </ListItem>
            <Divider />
            <ListItem button onClick={handleMenuClose}>
              <ListItemText primary="Resources" />
            </ListItem>
          </List>

          {/* Contact & App Store Links (Mobile View) */}
          <Box sx={{ mt: 3 }}>
            <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              📧 <a href="mailto:support@mentroz.com" style={{ textDecoration: "none", color: "inherit" }}>support@mentroz.com</a>
            </Typography>
            <a href="https://play.google.com/store/apps/details?id=com.mentroz.student" target="_blank" rel="noopener noreferrer">
              <Box component="img" src={googleimg} alt="Google Play" sx={{ height: 36, mt: 1 }} />
            </a>
            <Box component="img" src={appleimg} alt="App Store" sx={{ height: 36, mt: 1 }} />
          </Box>
        </Box>
      </Drawer>

            <section>
                <div className="top-part">
                    <div className="bgimg">
                        <img src={mainimage} alt="" width="100%" />
                    </div>
                    <div className="leftside">
                        <div className="left-content">
                            Acclerating The Path Towards <span>Assured</span> Career Success
                        </div>
                        <div className="enquire-btn">
                            <button className="enquire" onclick="scrollToSection('formcontainer')">
                                <div className="letter">Enquire now</div>
                                <div className="bi bi-arrow-right"></div>
                            </button>
                        </div>
                    </div>
                    <div className="right-div">
                        <img src={ mainimg } alt="" width="100%" className="rightimg" />
                    </div>
                </div>
                <div className="lable-div">
                    <div className="d-flex">
                        <div className="icon-box">
                            <img src={ iconimg1 } alt="" />
                        </div>
                        <div className="lable-item d-flex flex-column">
                            <div className="icon-title">
                                1.5 Million
                            </div>
                            <div className="icon-lable">
                                Student Impacted
                            </div>
                        </div>
                    </div>
                    <div className="d-flex">
                        <div className="icon-box">
                            <img src={ iconimg2 } alt="" />
                        </div>
                        <div className="lable-item d-flex flex-column">
                            <div className="icon-title">
                                250+
                            </div>
                            <div className="icon-lable">
                                Partner Institutes
                            </div>
                        </div>
                    </div>
                    <div className="d-flex">
                        <div className="icon-box">
                            <img src={ iconimg3 } alt=""  />
                        </div>
                        <div className="lable-item d-flex flex-column">
                            <div className="icon-title">
                                2
                            </div>
                            <div className="icon-lable">
                                Governments
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rewards-container">
                    <div className=" pt-5 pb-3">
                        <div className="d-flex align-items-center justify-content-center awards">
                            Awards and Recognition
                        </div>
                    </div>
                    <div className={ rewardscrolled ? "rewards-popup rewards" : "rewards" }>
                        <div className="row1">
                            <div className="reward">
                                <img src={ rewardicon } alt="" className='rewardimg' />
                                <div className="reward-details">
                                    Department of Promotion of Industry and Internal Trade - DPIIT
                                </div>
                            </div>
                            <div className="reward-logo">
                                <img src={ rewardicon } alt="" className='rewardimg'/>
                                <img src={ startupodisha } alt="" width="65%" height="60%"
                                    style={ { marginTop: '35px' } } className="align-logo" />
                            </div>
                        </div>
                        <div className="row1">
                            <div className="reward">
                                <img src={ rewardicon } alt="" className='rewardimg'/>
                                <div className="reward-details">
                                    Department of Higher Education - Govt. Of Odisha
                                </div>
                            </div>
                            <div className="reward-logo">
                                <img src={ rewardicon } alt="" className='rewardimg' />
                                <img src={ startupindia } alt="" width="65%" height="90%"
                                    className="align-logo" />

                            </div>
                        </div>
                        <div className="row1">
                            <div className="reward">
                                <img src={ rewardicon } alt="" className='rewardimg' />
                                <div className="reward-details">
                                    Top 20 Emerging Start-Up of the Year 2024
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="for-student-section">
                    <div className="for-student" id="">
                        <div className="line"></div>
                        <div className="title">For Students</div>
                    </div>
                    <div className="student-item">
                        <div className="student-card">
                            <img src={ student1 } alt="" width="100%" className={ imgpopup ? "stu-img1 img-popup" : "stu-img1" } />
                            <div className="d-flex flex-column gap-3">
                                <div className="category">className 8-9</div>
                                <div>
                                    <p><strong>Stream & Subject Selection -</strong> Advanced assessment & personalised
                                        guidance
                                        to help you select the perfect stream and subjects that align you to the right
                                        careers
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="student-card">
                            <img src={ student2 } alt="" width="100%" className={ imgpopup ? "stu-img2 img-popup" : "stu-img2" } />
                            <div className="d-flex flex-column gap-3">
                                <div className="category">className 10-12</div>
                                <div>
                                    <p><strong>Stream & Subject Selection -</strong> Advanced assessment & personalised
                                        guidance
                                        to help you select the perfect stream and subjects that align you to the right
                                        careers
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="student-card">
                            <img src={ student3 } alt="" width="100%" className={ imgpopup ? "stu-img3 img-popup" : "stu-img3" } />
                            <div className="d-flex flex-column gap-3">
                                <div className="category">Graduates</div>
                                <div>
                                    <p><strong>Stream & Subject Selection -</strong> Advanced assessment & personalised
                                        guidance
                                        to help you select the perfect stream and subjects that align you to the right
                                        careers
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div>
                    <div className="partner-heading">
                        <div>
                            Partner Institutes
                        </div>
                    </div>
                    <div className="carousel-divs">
                        <div className="carousel-tracks">
                            <div className="carousel-items"><img src={ Pimg1 } alt="Slide 1" /></div>
                            <div className="carousel-items"><img src={ Pimg2 } alt="Slide 2" /></div>
                            <div className="carousel-items"><img src={ Pimg3 } alt="Slide 3" /></div>
                            <div className="carousel-items"><img src={ Pimg4 } alt="Slide 4" /></div>
                            <div className="carousel-items"><img src={ Pimg5 }
                                alt="Slide 5" /> </div>
                            <div className="carousel-items"><img src={ Pimg6 } alt="Slide 6" />
                            </div>
                            <div className="carousel-items"><img src={ Pimg1 } alt="Slide 1" /></div>
                            <div className="carousel-items"><img src={ Pimg2 } alt="Slide 2" /></div>
                            <div className="carousel-items"><img src={ Pimg3 } alt="Slide 3" /></div>
                            <div className="carousel-items"><img src={ Pimg4 } alt="Slide 4" /></div>
                            <div className="carousel-items"><img src={ Pimg5 }
                                alt="Slide 5" /> </div>
                            <div className="carousel-items"><img src={ Pimg6 } alt="Slide 6" />
                            </div>
                            <div className="carousel-items"><img src={ Pimg1 } alt="Slide 1" /></div>
                            <div className="carousel-items"><img src={ Pimg2 } alt="Slide 2" /></div>
                            <div className="carousel-items"><img src={ Pimg3 } alt="Slide 3" /></div>
                            <div className="carousel-items"><img src={ Pimg4 } alt="Slide 4" /></div>
                            <div className="carousel-items"><img src={ Pimg5 }
                                alt="Slide 5" /> </div>
                            <div className="carousel-items"><img src={ Pimg6 } alt="Slide 6" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="forinstitution-section" id="institution-section">
                    <div className="for-institution" id="">
                        <div className="line"></div>
                        <div className="title">For Institutions</div>
                    </div>
                    <div className="d-flex justify-content-between int-cards">
                        <div className="card">
                            <img src={ instimg1 } className="card-img-top" alt="..." height="250px"
                                width="250px" />
                            <div className="card-body">
                                <h5 className="card-title">Career Lab</h5>
                                <p className="card-text">We set up career labs in alignment with NEP 2020 at institutions to
                                    give
                                    exposure and practical skills right from institutions to accelerate the career
                                </p>

                            </div>
                        </div>
                        <div className="card">
                            <img src={ instimg2 } className="card-img-top" alt="..." height="250px"
                                width="250px" />
                            <div className="card-body">
                                <h5 className="card-title">Awareness & Sessions</h5>
                                <p className="card-text">Regular career programs, life skill development activities and
                                    employability
                                    sessions complementary
                                </p>

                            </div>
                        </div>
                        <div className="card">
                            <img src={ instimg3 } className="card-img-top" alt="..." height="250px"
                                width="250px" />
                            <div className="card-body">
                                <h5 className="card-title">Virtual Counselling Cell</h5>
                                <p className="card-text">We set up career labs in alignment with NEP 2020 at institutions to
                                    give
                                    exposure and practical skills right from institutions to accelerate the career
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="associated-heading">
                        <div>
                            Corporates Partner
                        </div>
                    </div>
                    <div className="carousel-div">
                        <div className="company-track">
                            <div className="carousel-companylogos"><img src={ corpimg1 } alt="Slide 1" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg2 } alt="Slide 2" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg3 } alt="Slide 3" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg4 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg5 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg6 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg7 }
                                alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg8 }
                                alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg9 }
                                alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg1 } alt="Slide 1" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg2 } alt="Slide 2" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg3 } alt="Slide 3" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg4 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg5 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg6 } alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg7 }
                                alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg8 }
                                alt="Slide 4" /></div>
                            <div className="carousel-companylogos"><img src={ corpimg9 }
                                alt="Slide 4" /></div>

                        </div>
                    </div>
                </div>
                <div>
                    <div className="for-timeline">
                        <div className="line"></div>
                        <div className="title">How It Works</div>
                    </div>
                    <div className="timeline">
                        <div className={ timelineview ? "show timeline__event  animated fadeInUp delay-3s timeline__event--type1 timelineleft" : "timeline__event  animated fadeInUp delay-3s timeline__event--type1 timelineleft" }>
                            <div className="timeline__event__date">
                                <img src={ programimg1 } alt="" className='programimg' />
                            </div>
                            <div className="timeline__event__content ">
                                <div className="timeline__event__title">
                                    How It Works
                                </div>
                                <div className="timeline__event__description">
                                    After report interpretation meeting, the counselor makes a thorough plan with short
                                    milestones
                                    to meet the desired career goal. Mentroz too keep a continous track of the milestone
                                    achievements guiding towards sure shot success
                                </div>
                            </div>
                            <div className="timeline__event__icon "></div>
                            <DotLottieReact
                                className="lottie1"
                                src="https://lottie.host/d41f2b6d-c994-43bd-a205-9ca3da2684ae/tZSy8XIzuG.lottie"
                                autoplay
                                speed="0.2"
                            />
                        </div>
                        <div className={ timelineview ? "show timeline__event animated fadeInUp delay-2s timeline__event--type2 timelineright" : "timeline__event animated fadeInUp delay-2s timeline__event--type2 timelineright" }>
                            <div className="timeline__event__date">
                                <img src={ programimg2 } alt="" width="300px" />
                            </div>
                            <div className="timeline__event__content">
                                <div className="timeline__event__title">
                                    Plan
                                </div>
                                <div className="timeline__event__description">
                                    After report interpretation meeting, the counselor makes a thorough plan with short
                                    milestones
                                    to meet the desired career goal. Mentroz too keep a continous track of the milestone
                                    achievements guiding towards sure shot success
                                </div>
                            </div>
                            <div className="timeline__event__icon"> <i className="lni-burger"></i></div>
                            <DotLottieReact
                                className="lottie2"
                                src="https://lottie.host/d41f2b6d-c994-43bd-a205-9ca3da2684ae/tZSy8XIzuG.lottie"
                                autoplay
                                speed="0.2"
                            />
                        </div>
                        <div className={ timelineview ? "show timeline__event animated fadeInUp delay-1s timeline__event--type3 timelineleft" : "timeline__event animated fadeInUp delay-1s timeline__event--type3 timelineleft" }>
                            <div className="timeline__event__date">
                                <img src={ programimg3 } alt="" className='programimg' />
                            </div>
                            <div className="timeline__event__content">
                                <div className="timeline__event__title">
                                    Track & Mentored
                                </div>
                                <div className="timeline__event__description">
                                    After report interpretation meeting, the counselor makes a thorough plan with short
                                    milestones
                                    to meet the desired career goal. Mentroz too keep a continous track of the milestone
                                    achievements guiding towards sure shot success
                                </div>
                            </div>
                            <div className="timeline__event__icon"><i className="lni-slim"></i></div>
                            <DotLottieReact
                                className="lottie3"
                                src="https://lottie.host/d41f2b6d-c994-43bd-a205-9ca3da2684ae/tZSy8XIzuG.lottie"
                                autoplay
                                speed="0.2"
                            />
                        </div>
                        <div className={ timelineview ? "show timeline__event animated fadeInUp timeline__event--type1 timelineright" : "timeline__event animated fadeInUp timeline__event--type1 timelineright" }>

                            <div className="timeline__event__date">
                                <img src={ programimg4 } alt="" className='programimg' />
                            </div>
                            <div className="timeline__event__content">
                                <div className="timeline__event__title">
                                    Understand
                                </div>
                                <div className="timeline__event__description">
                                    After report interpretation meeting, the counselor makes a thorough plan with short
                                    milestones
                                    to meet the desired career goal. Mentroz too keep a continous track of the milestone
                                    achievements guiding towards sure shot success
                                </div>
                            </div>
                            <div className="timeline__event__icon"><i className="lni-cake"></i> </div>
                            <DotLottieReact
                                className="lottie4"
                                src="https://lottie.host/d41f2b6d-c994-43bd-a205-9ca3da2684ae/tZSy8XIzuG.lottie"
                                autoplay
                                speed="0.2"
                            />
                        </div>
                        <div className={ timelineview ? "show timeline__event animated fadeInUp delay-1s timeline__event--type5 timelineleft" : "timeline__event animated fadeInUp delay-1s timeline__event--type5 timelineleft" }>

                            <div className="timeline__event__date">
                                <img src={ programimg5 } alt="" className='programimg' />
                            </div>
                            <div className="timeline__event__content">
                                <div className="timeline__event__title">
                                    Win & Excel
                                </div>
                                <div className="timeline__event__description">
                                    After report interpretation meeting, the counselor makes a thorough plan with short
                                    milestones
                                    to meet the desired career goal. Mentroz too keep a continous track of the milestone
                                    achievements guiding towards sure shot success
                                </div>
                            </div>
                            <div className="timeline__event__icon"><i className="lni-slim"></i></div>

                        </div>
                    </div>
                </div>

                <div className="portfolio-div">
                    <div className="packages-type">
                        <div className="line"></div>
                        <div className="title">Programs Offered</div>
                    </div>
                    <div className="nav-bar nav">
                        <div className="nav-item item1 active" data-bs-toggle="tab" href="#Career"><span
                            className="bi bi-1-circle"></span>Choose Career</div>
                        <div className="nav-item item2" data-bs-toggle="tab" href="#Execute"><span
                            className="bi bi-2-circle"></span>Plan & Execute</div>
                        <div className="nav-item item3" data-bs-toggle="tab" href="#Upskilled"><span
                            className="bi bi-3-circle"></span>Upskilled</div>

                    </div>
                    <div className="tab-content">
                        <div className="package-timeline tab-pane active" id="Career">
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part1">
                                    <div><img src={ timelineimg1 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Psychometric Assessment</div>
                                        <p>
                                            Discover where your strengths and - passions lie with our advanced career
                                            exploration service. <span className="hidden" id="moreText1">This tool analyzes your
                                                unique abilities and interests, guiding
                                                you toward potential career paths that align with your personal profile.
                                                It's an
                                                essential first step for anyone uncertain about their future direction,
                                                helping
                                                you
                                                make informed and confident decisions.</span>
                                            <span className="more-details"
                                                onClick={ (event) => toggleText('moreText1', event.target) }>
                                                More Details
                                            </span>


                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part2">
                                    <div><img src={ timelineimg2 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Career Library</div>
                                        <p>
                                            Explore a vast collection of career information with insights into 16 career
                                            clusters and over 3500 options. <span className="hidden" id="moreText2"> This
                                                resource
                                                empowers you to dive deep into the
                                                possibilities, providing you with all the details you need to make the best
                                                choice
                                                for your future success. Expand your knowledge and find a path that
                                                resonates
                                                with
                                                your ambitions.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText2', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part3">
                                    <div><img src={ timelineimg3 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Best Match</div>
                                        <p>
                                            Explore a vast collection of career information with insights into 16 career
                                            clusters and over 3500 options. <span className="hidden" id="moreText3"> This
                                                resource
                                                empowers you to dive deep into the
                                                possibilities, providing you with all the details you need to make the best
                                                choice
                                                for your future success. Expand your knowledge and find a path that
                                                resonates
                                                with
                                                your ambitions.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText3', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="package-timeline tab-pane" id="Execute">
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part4">
                                    <div><img src={ timelineimg4 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Career Planner</div>
                                        <p>
                                            Embark on a well-structured career path with personalized guidance every step of
                                            the
                                            way. This <span className="hidden" id="moreText4"> option helps you set clear goals
                                                and
                                                build a comprehensive plan, ensuring
                                                you're on track from high school to your dream career.</span><span
                                                    className="more-details" onClick={ (event) => toggleText('moreText4', event.target) }>More
                                                Details</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part5">
                                    <div><img src={ timelineimg5 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Career Tracker</div>
                                        <p>
                                            Stay on course with ongoing support as you progress through your career journey.
                                            This option allows you to monitor your progress, <span className="hidden"
                                                id="moreText5">
                                                adjust plans as needed, and make
                                                sure you're always moving toward success.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText5', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part6">
                                    <div><img src={ timelineimg6 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Expert Mentorship</div>
                                        <p>
                                            Connect with seasoned professionals. in your desired field. Through their
                                            insights,
                                            you'll get a clear understanding of <span className="hidden" id="moreText6"> both the
                                                challenges and advantages of your
                                                chosen career, helping you make smart, informed decisions to reach your
                                                goals.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText6', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part7">
                                    <div><img src={ timelineimg7 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Admission Assistance</div>
                                        <p>
                                            Receive end-to-end support in securing your admission to the best institutions.
                                            From
                                            selecting the right course to handling negotiations <span className="hidden"
                                                id="moreText7"> and final admission processes,
                                                we guide you through each step of your academic path.</span><span
                                                    className="more-details" onClick={ (event) => toggleText('moreText7', event.target) }>More
                                                Details</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part8">
                                    <div><img src={ timelineimg8 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Scholarship Assist</div>
                                        <p>
                                            Discover a variety of scholarships tailored to your specific needs. Whether it's
                                            merit-based, need-based, or for specific talents, <span className="hidden"
                                                id="moreText8"> we've gathered all options in one
                                                place to help fund your educational journey.</span><span
                                                    className="more-details" onClick={ (event) => toggleText('moreText8', event.target) }>More
                                                Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part9">
                                    <div><img src={ timelineimg9 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Entrance World</div>
                                        <p>
                                            Access comprehensive information on entrance exams relevant to your career path.
                                            From eligibility criteria and <span className="hidden" id="moreText9"> registration
                                                processes to study materials, you'll have
                                                everything you need to succeed and secure your place in top
                                                programs.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText9', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part10">
                                    <div><img src={ timelineimg10 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Institution Gallery</div>
                                        <p>
                                            Explore a wide range of institutions in India and abroad that offer programs
                                            aligned
                                            with your career aspirations. <span className="hidden" id="moreText10">
                                                Discover essential details like course structure, fees, and eligibility to
                                                make
                                                the
                                                best choice for your future education.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText10', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part11">
                                    <div><img src={ timelineimg11 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Event Corner</div>
                                        <p>
                                            Stay updated with the latest events in the world of careers, sports, networking,
                                            and
                                            academics. These opportunities allow you <span className="hidden" id="moreText11">to
                                                enhance your skills, build connections,
                                                and showcase your talents on a larger stage.</span><span
                                                    className="more-details" onClick={ (event) => toggleText('moreText11', event.target) }>More
                                                Details</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="package-timeline tab-pane" id="Upskilled">
                            <div className="containers left">
                                <div className="p-content d-flex gap-2 part12">
                                    <div><img src={ timelineimg12 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Life Skills Session</div>
                                        <p>
                                            This option offers an in-depth 120-hour program designed to help you navigate
                                            both
                                            personal and professional challenges. You'll develop key skills such as <span
                                                className="hidden" id="moreText12">
                                                decision-making, managing rejection, and effective social behavior. These
                                                tools
                                                are
                                                crucial for success in various aspects of life, empowering you to handle
                                                real-world
                                                situations confidently.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText12', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="containers right">
                                <div className="p-content d-flex gap-2 part13">
                                    <div><img src={ timelineimg13 } alt="" width="143px" /></div>
                                    <div>
                                        <div className="program-title">Basic Employability Session</div>
                                        <p>
                                            This 120-hour training equips you with the fundamental skills needed to excel in
                                            the
                                            workplace. From communication and leadership <span className="hidden"
                                                id="moreText13">to
                                                networking and grooming, you will be
                                                prepared to meet the demands of a rapidly evolving job market right from
                                                high
                                                school.</span><span className="more-details"
                                                    onClick={ (event) => toggleText('moreText13', event.target) }>More Details</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="subscription-content">
                    <div className="packages-type">
                        <div className="line"></div>
                        <div className="title">Programs Offered</div>
                    </div>
                    <div className="subscription-table">



                        <div className="freesubscription">
                            <div className="sub-toppart">
                                <div className="sub-title">Basic</div>
                                <div className="sub-price"><span className="price">&#8377;0 </span><span className="sub-duration">for 7
                                    days</span></div>
                            </div>
                            <div className="features">
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Psychometric Assessment
                                    </div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Career divbrary</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Best Match</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Career Planner</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Career Tracker</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Expert Mentorship </div>
                                    <div>1 session</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Scholarship Assistance
                                    </div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Entrance World</div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-cross.png" alt="" width="19px" /> Admission Assistance</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Event Corner</div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Life Skills</div>
                                    <div>2 Levels</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Basic Employability</div>
                                    <div>2 Levels</div>
                                </div>
                            </div>
                            <div>
                                <button className="buttons">Get Started</button>
                            </div>
                        </div>
                        <div className="paidsubscription">
                            <div className="sub-toppart">
                                <div className="sub-title">Premium</div>
                                <div className="sub-price"><span className="price">&#8377;4999/ </span><span
                                    className="sub-duration">365 days</span></div>
                            </div>
                            <div className="features">
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Psychometric Assessment
                                    </div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Career divbrary</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Best Match</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Career Planner</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Career Tracker</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Expert Mentorship </div>
                                    <div>1 session</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Scholarship Assistance
                                    </div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Entrance World</div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Admission Assistance</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Event Corner</div>
                                    <div>7 Days</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Life Skills</div>
                                    <div>2 Levels</div>
                                </div>
                                <div className="sub-details">
                                    <div><img src="./image/circle-right.png" alt="" width="20px" /> Basic Employability</div>
                                    <div>2 Levels</div>
                                </div>
                            </div>
                            <div>
                                <button className="buttons">Get Started</button>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="phone-subscription d-none">
                    <div>
                        <div>
                            CHOOSE YOUR PLAN
                        </div>
                    </div>
                    <div className="plans">
                        <div className="free-plan">
                            <div className="price-tag">
                                <div className="price">0.00/7DAYS</div>
                                <div>
                                    <div className="basic-plan">
                                        Basic Plan
                                    </div>
                                </div>
                            </div>
                            <div>
                                Includinfg Tax And Auto Re-new
                            </div>
                            <div className="plan-items d-flex flex-column gap-1 mt-3">
                                <div className="d-flex gap-3">
                                    <span>
                                        <img src="./image/check-mark_5290058.png" alt="" height="25px" />
                                    </span>
                                    <div>
                                        Scholarship Assistance
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <span>
                                        <img src="./image/check-mark_5290058.png" alt="" height="25px" />
                                    </span>
                                    <div>
                                        Scholarship Assistance
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <span>
                                        <img src="./image/check-mark_5290058.png" alt="" height="25px" />
                                    </span>
                                    <div>
                                        Scholarship Assistance
                                    </div>
                                </div>
                                <div className="d-flex gap-3">
                                    <span>
                                        <img src="./image/check-mark_5290058.png" alt="" height="25px" />
                                    </span>
                                    <div>
                                        Scholarship Assistance
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                    <div>

                    </div>

                </div>
                <div className="highlights-div">
                    <div className="packages-type" width="100%">
                        <div className="line"></div>
                        <div className="title">Highlights</div>
                    </div>
                    <div className="highlights-container">
                        <div className="highlights">
                            <div className="highlights-inner" id="highlightsInner">
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">"The framework presented in the workshop was simple, yet
                                        effective. It helped that we went in great detail through everyone's goals and came
                                        up
                                        with suggestions to improvise them."</p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic1} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Saroj Padhi</p>
                                            <p className="profile-role">Frontrnd Developer</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">"After the Goal setting workshop, I now know how to
                                        prioritize
                                        and quantify things better which will help me reach the goal I want to reach."</p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic2} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Stitapragyan Mohanty</p>
                                            <p className="profile-role">BDM</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">"While goals were defined and identified, the career
                                        workshop
                                        shall help me a granular plan on how they can be achieved."</p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic3} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Prakash Samantaray</p>
                                            <p className="profile-role">Full Stack Developer</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">"The goal-setting workshop was engaging and very
                                        interactive.
                                        The activities were fun to be a part of and helped me plan my career and future. ."
                                    </p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic4} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Gyana Ranjan</p>
                                            <p className="profile-role">Student</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">“The framework presented in the workshop was simple, yet
                                        effective. It helped that we went in great detail through everyone’s goals and came
                                        up
                                        with suggestions to improvise them.”</p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic5} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Subhashree Sahoo</p>
                                            <p className="profile-role">Employee</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial">
                                    <span className="quote-icon bi bi-quote"></span>
                                    <p className="testimonial-text">"The report was a good indicator of my main areas of
                                        interests
                                        and orientation. For people who want to go a bit specific, there is also a section
                                        on
                                        occupational suitability based on the profile."</p>
                                    <div className="d-flex align-items-center mt-3">
                                        <img src={pic6} alt="Jane Doe" className="profile-img" />
                                        <div className="profile-info">
                                            <p className="profile-name">Subhalaxmi Mohapata</p>
                                            <p className="profile-role">Banker</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="buttons">
                            <button id="prev" className="1-btn" onClick={() => moveCarousel(-1)}>Prev</button>
                            <button id="next" className="2-btn" onClick={() => moveCarousel(1)}>Next</button>
                        </div>
                    </div>
                </div>
                <div className="inputcontainer">
                    <div className="query-container " id="formcontainer">
                        <div>
                            <h2>Get In Touch</h2>
                        </div>
                        <div className="d-flex flex-column">
                            <input type="text" placeholder="Name*" required />
                            <input type="tel" placeholder="Phone*" required />
                            <input type="email" placeholder="Mail*" required />
                            <textarea placeholder="What are your queries?*" required></textarea>
                        </div>
                        <div>

                            <div className="file-upload">
                                <label for="fileInput">📎 Attach Files</label>
                                <input type="file" id="fileInput" multiple />
                            </div>


                            <div className="condition-checkbox">
                                <span>
                                    <input type="checkbox" id="subscribe" />
                                </span>
                                <div>
                                    <label for="subscribe">Sign up for our email list for updates, promotions, and
                                        more.</label>
                                </div>
                            </div>


                            <button className="submit-btn">Send</button>


                            <div className="recaptcha d-flex">
                                <div>
                                    This site is protected by reCAPTCHA and the Google <a href="#"
                                        style={ { Color: 'lightgray' } }>Privacy Policy</a>
                                </div>
                                <div>
                                    <a href="#" style={ { Color: 'lightgray' } }>Terms of Service</a> apply.
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="text-container">
                        <h2>How can we help?</h2>
                        <p>
                            I understand that each student's situation and needs are unique to them.
                            Tell us more about what you're looking for, and we will get back to you soon.
                        </p>
                        <img src={footerimg} alt="" className='footerimg'/>
                    </div>
                </div>

            </section>
            <footer className="footer">
                <div className="footer-top">
                    <div className="footer-section">
                        <div className="footer-head">Call Our Helpline</div>
                        <p>Got career-related questions? Talk to our experts!</p>
                    </div>

                    <div className="footer-section">
                        <div className="footer-head">Subscribe to our Newsletter</div>
                        <p>Expert-written articles and everything else you need to choose the right career.</p>
                        <div className="subscribe-box">
                            <input type="email" placeholder="Enter your email" />
                            <button type="">Subscribe</button>
                        </div>
                    </div>

                    <div className="footer-section">
                        <div className="footer-head">Stay Connected</div>
                        <div className="social-icons">
                            <span className="bi bi-twitter"></span>
                            <a href="https://www.facebook.com/mentroz" target="_blank"><span className="bi bi-facebook"></span></a>
                            <a href="https://www.instagram.com/mentroz_ai/" target="_blank"><span
                                className="bi bi-instagram"></span></a>
                            <a href="https://www.linkedin.com/company/mentroz/" target="_blank"><span
                                className="bi bi-linkedin"></span></a>

                        </div>
                    </div>
                    <div className="footer-section">
                        <div className="footer-head download-heading">Download App</div>
                        <div className="download-icons d-flex gap-4">
                            <div className="googleimg">
                                <a href="https://play.google.com/store/apps/details?id=com.mentroz.student&hl=en"
                                    target="_blank"><img src={googleimg} alt="" height="37px"
                                        width="120px" /></a>
                            </div>
                            <div className="iphoneimg">
                                <img src={appleimg} alt="" height="37px" width="120px" />
                            </div>
                        </div>
                    </div>

                </div>

                <div className="footer-links d-none">
                    <ul>
                        <h3>How We Help</h3>
                        <li><a href="#">Career Counselling for className 8-9</a></li>
                        <li><a href="#">Career Counselling for className 10-12</a></li>
                        <li><a href="#">Career Counselling for Graduates</a></li>
                    </ul>

                    <ul>
                        <h3>Popular Careers</h3>
                        <li><a href="#">Career in Design</a></li>
                        <li><a href="#">Career in Engineering</a></li>
                        <li><a href="#">Career in Ethical Hacking</a></li>
                        <li><a href="#">View All Popular Careers</a></li>
                    </ul>

                    <ul>
                        <h3>Popular Blogs</h3>
                        <li><a href="#">Career Options for PCM Students</a></li>
                        <li><a href="#">How to Become a Psychologist</a></li>
                        <li><a href="#">Difference Between CBSE, ICSE & IB</a></li>
                        <li><a href="#">View All Popular Blogs</a></li>
                    </ul>
                </div>
            </footer>



        </>

    )
}
export default MainUserscreen
