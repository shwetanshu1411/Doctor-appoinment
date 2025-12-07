// import { useAuth } from "@clerk/clerk-react";
// import { useEffect } from "react";
// import { useState } from "react";
// import Sidebar from "./components/Sidebar.jsx";
// import DoctorForm from "./components/DoctorForm.jsx";
// import DoctorList from "./components/DoctorList.jsx";
// import SlotForm from "./components/SlotForm.jsx";

// function AdminPage() {
//   const { getToken, isSignedIn } = useAuth(); // Clerk hook
//   const [activeTab, setActiveTab] = useState("doctors");

//   useEffect(() => {
//     const fetchToken = async () => {
//       if (isSignedIn) {
//         const token = await getToken();
//         console.log("🔑 Clerk JWT:", token);
//       } else {
//         console.log("❌ Not signed in");
//       }
//     };
//     fetchToken();
//   }, [isSignedIn, getToken]);

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       <Sidebar setActiveTab={setActiveTab} />
//       <div className="flex-grow p-6">
//         {activeTab === "doctors" && (
//           <>
//             <DoctorForm />
//             <DoctorList />
//           </>
//         )}
//         {activeTab === "slots" && <SlotForm />}
//       </div>
//     </div>
//   );
// }

// export default AdminPage;



import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import DoctorForm from "./components/DoctorForm.jsx";
import DoctorList from "./components/DoctorList.jsx";
import ManageSlots from "./components/ManageSlots.jsx";

function AdminPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-grow p-6">
        <Routes>
          {/* Doctors Page */}
          <Route
            path="doctors"
            element={
              <>
                <DoctorForm />
                <DoctorList />
              </>
            }
          />

          {/* Slots Page */}
          <Route path="slots" element={<ManageSlots />} />

          {/* Default Redirect */}
          <Route
            path="*"
            element={
              <>
                <DoctorForm />
                <DoctorList />
              </>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default AdminPage;
