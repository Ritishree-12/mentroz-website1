import React from "react";
import { Box } from "@mui/material";
import Navbar from "../../layout/Navbar";
import Hero from "./Hero";
import AwardsRecognition from "./AwardsRecognition";
import ForStudents from "./ForStudents";
import PartnerInstitutes from "./PartnerInstitutes";
import ForInstitutions from "./ForInstitutions";
import CorporatePartners from "./CorporatePartners";
import HowItWorks from "./HowItWorks";
import Contact from "../contact/Contact";
import Footer from "../../layout/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Box id="top">
        <Hero />
      </Box>
      <Box id="awards">
        <AwardsRecognition />
      </Box>
      <Box id="programs">
        <ForStudents />
      </Box>
      <Box id="institutes">
        <PartnerInstitutes />
      </Box>
      <Box id="institutions">
        <ForInstitutions />
      </Box>
      <Box id="partners">
        <CorporatePartners />
      </Box>
      <Box id="how-it-works">
        <HowItWorks />
      </Box>
      <Box>
        <Contact />
      </Box>
      <Footer />
    </>
  );
};

export default Home;
