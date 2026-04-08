import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardComponent from "./DashboardComponent";
import LandingPage from "./SettingsPanel";
import UserProfile from "./UserProfile";
import NotFoundPage from "./NotFoundPage";


function App(){
  return (
  
    <BrowserRouter>
    <Routes>
        {/* Default Route */}
        <Route path="/" element={<LandingPage />} />

        {/* Static Route */}
        <Route path="/dashboard" element={<DashboardComponent />} />

        {/* Dynamic Route */}
        <Route path="/user/:userId" element={<UserProfile />} />

        {/* 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
