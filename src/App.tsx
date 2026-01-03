import "./App.css";
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Booking from "./page/Booking";
import DriverAttendance from "./page/DriverAttendance";
import AddBooking from "./page/Booking/Booking_pages/add/AddBooking";
import New from "./page/Booking/Booking_pages/new/New";
import Live from "./page/Booking/Booking_pages/live/Live";
import Completed from "./page/Booking/Booking_pages/Complete/Completed";
import Enquiry from "./page/Booking/Booking_pages/Enquiry/Enquiry";
import Cancel from "./page/Booking/Booking_pages/Cancel/Cancel";
import Telecancel from "./page/Booking/Booking_pages/tele/Telecancel";
import Attachment from "./page/Attachment";
import Dashboard from "./page/Dashboard";
import Login from "./page/Login";
import Drivercall from "./page/Drivercall";
import MainLayout from "./Components/DriverCall/MainLayout";

const App: React.FC = () => {
  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => e.preventDefault();
    document.addEventListener("copy", handleCopy);
    return () => document.removeEventListener("copy", handleCopy);
  }, []);

  const location = useLocation();

  // ✅ CHANGED ONLY HERE (session → local)
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  if (!isLoggedIn && location.pathname !== "/login") {
    return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

      {isLoggedIn && (
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/driveratendance" element={<DriverAttendance />} />
          <Route path="/drivercall" element={<Drivercall data={[]} />} />

          <Route path="/booking" element={<Booking />}>
            <Route index element={<Navigate to="live" replace />} />
            <Route path="add" element={<AddBooking />} />
            <Route path="new" element={<New />} />
            <Route path="live" element={<Live />} />
            <Route path="completed" element={<Completed />} />
            <Route path="enquiry" element={<Enquiry />} />
            <Route path="cancel" element={<Cancel />} />
            <Route path="telecancel" element={<Telecancel />} />
          </Route>

          <Route path="/attachment" element={<Attachment />} />
        </Route>
      )}
    </Routes>
  );
};

export default App;
