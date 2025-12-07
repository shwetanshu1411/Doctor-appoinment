
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import AllDoctors from "./Pages/AllDoctors";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import MyProfile from "./Pages/Myprofile";
import Appointment from "./Pages/Appointment";
import Footer from "./Components/Footer";
import Chatbot from "./Components/Chatbot";

// Admin
import AdminPage from "./admin/index";
import AdminRoute from "./admin/components/AdminRoute";
import AdminLogin from "./admin/components/AdminLogin"; 

const App = () => {
  return (
    <div className="mx-4 sm:mx-[10%] flex flex-col min-h-screen relative">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/doctors" element={<AllDoctors />} />
          <Route path="/doctors/:speciality" element={<AllDoctors />} />
          <Route path="/doctor/:id" element={<Appointment />} />
          <Route path="/appointment/:docId" element={<Appointment />} />

          {/* Admin Login Route */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* ✅ Make sure AdminPage only loads when logged in as Admin */}
          <Route
            path="/admin/*"
            element={
              <AdminRoute>
                <AdminPage />
                  
              </AdminRoute>
             
            }
          />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default App;
