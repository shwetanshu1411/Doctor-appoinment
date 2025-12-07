// import { SignIn, useUser } from "@clerk/clerk-react";
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const { user } = useUser();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (user) {
//       // Check if admin
//       if (user.primaryEmailAddress?.emailAddress === import.meta.env.VITE_ADMIN_EMAIL) {
//         navigate("/admin");
//       } else {
//         navigate("/");
//       }
//     }
//   }, [user, navigate]);

//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <SignIn path="/login" routing="path" signUpUrl="/sign-up" />
//     </div>
//   );
// };

// export default Login;
import { SignIn } from "@clerk/clerk-react";

const Login = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn
        path="/login"
        routing="path"
        signUpUrl="/signup"
        redirectUrl="/login-redirect" // ✅ after login go here
      />
    </div>
  );
};

export default Login;
