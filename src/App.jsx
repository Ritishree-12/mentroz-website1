import React from "react";
import { Routes, Route } from "react-router-dom";
// import Psychometric from "./components/screens/psychometric/Psyschometric";
import MainLayout from "./components/mainlayout/MainLayout";
// import { Routes } from "react-router-dom";
import Login from "./components/auth/Login";
import MultiStepForm from "./components/auth/MultiStepForm";
import Footer from "./components/layouts/footer/Footer";
import Mainscreen from "./components/mainscreen"
import Home from "./component/pages/home-section/Home";


const App = () => {
  return (

    <>
      {/* <Mainscreen /> */}
      <Home />
      {/* <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<MultiStepForm />} />
        <Route path="/main-layout/*" element={<MainLayout />} />


      </Routes> */}
      {/* <Footer /> */}
    </>


  );
};

export default App;