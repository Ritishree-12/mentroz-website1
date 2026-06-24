import React from "react";
import { Routes, Route } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";
import Career from "../../screens/career/Career";
import Plan from "../../screens/plans/Plan";
import Upskilled from "../../screens/upskilled/Upskilled";
import Subscription from "../../auth/Subscription";
import Psychometric from '../../screens/psychometric/Psyschometric';
import BestMatch from '../../screens/bestmatch/BestMatch';
import CareerPlanner from '../../screens/careerpalnner/CareerPlanner';
import ExpertMentorship from '../../screens/ExpertMentorships/ExpertMentorship';
import AdmissionAssist from '../../screens/admission/AdmissionAssist';
import Scholarship from '../../screens/scholarship/Scholarship';
import Entrance from '../../screens/entranceworld/Entrance';
import Event from '../../screens/event/Event';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
// import Upskilled from '../screens/upskilled/Upskilled';
import Lifeskill from '../../screens/lifeskills/Lifeskill';
import Employability from '../../screens/employability/Employability';
import CareerLibrary from "../../screens/careerlibrary/CareerLibrary";
import BookSession from "../../screens/booksession/BookSession";
import Support from "../../screens/support/Support";
import Profile from "../../screens/profile/Profile";
import Assessment from "../../assesment/Assesment";
// import Subscription from '../../screens/subscription/Subscription';


const MainContent = () => {
    return (
        <Box component="main" sx={{ flexGrow: 1, p: 3, mb:5}}>
            <Toolbar />
            <Routes>
                <Route path="/career" element={<Career />} />
                <Route path="/plan" element={<Plan />} />
                <Route path="/upskilled" element={<Upskilled />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/psychometric" element={<Psychometric />} />
                <Route path="/bestmatch" element={<BestMatch />} />
                <Route path="/career-planner" element={<CareerPlanner />} />
                <Route path="/career-library" element={<CareerLibrary/>} />
                <Route path="/expert-mentorship" element={<ExpertMentorship />} />
                <Route path="/admission-assist" element={<AdmissionAssist />} />
                <Route path="/scholarship" element={<Scholarship />} />
                <Route path="/entrance" element={<Entrance />} />
                <Route path="/event-corner" element={<Event />} />
                <Route path="/life-skills" element={<Lifeskill />} />
                <Route path="/emloyability" element={<Employability />} />
                 <Route path="/subscription" element={<Subscription />} />
                 <Route path="/book-session" element={<BookSession/>} />
                 <Route path="/support" element={<Support />} />
                 <Route path="/profile" element={<Profile />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="*" element={<Career />} />
            </Routes>
        </Box>
    );
};

export default MainContent;
