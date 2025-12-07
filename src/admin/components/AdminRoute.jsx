import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import PropTypes from "prop-types";

function AdminRoute({ children }) {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) return <p>Loading...</p>;

  if (!isSignedIn) {
    // Not signed in → send to admin login page
    return <Navigate to="/admin/login" replace />;
  }

  const adminEmail = "shwetanshuthakur149@gmail.com";

  if (user?.primaryEmailAddress?.emailAddress === adminEmail) {
    // ✅ Admin access granted
    return children;
  }

  // ❌ Not an admin → send to normal homepage
  return <Navigate to="/" replace />;
}

AdminRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AdminRoute;

