import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      if (user?.primaryEmailAddress?.emailAddress === "your-admin-email@example.com") {
        // ✅ Redirect admin directly to /admin
        navigate("/admin");
      } else {
        // ✅ Redirect normal users to home (or profile)
        navigate("/my-profile");
      }
    }
  }, [isLoaded, isSignedIn, user, navigate]);

  return (
    <div className="flex justify-center items-center h-screen">
      <h2 className="text-xl">Redirecting...</h2>
    </div>
  );
};

export default AdminLogin;
