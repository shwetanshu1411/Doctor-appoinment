import { useNavigate, NavLink } from 'react-router-dom'; 
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react';
import hospitalLogo from '../assets/hospital logo.png';

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoaded, isSignedIn, user } = useUser();

  // ✅ Debug log
  if (isLoaded) {
    console.log("Navbar Clerk state:", { isSignedIn, user });
    if (isSignedIn) {
      console.log("Signed in as:", user?.primaryEmailAddress?.emailAddress);
    }
  }

  return (
    <div className="flex items-center space-x-8 justify-between p-4 bg-gray-400">
      <img
        onClick={() => navigate('/')}
        src={hospitalLogo}
        alt="hospital logo"
        style={{ width: "100px", cursor: "pointer" }}
      />

      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/"><li className="py-1">HOME</li></NavLink>
        <NavLink to="/doctors"><li className="py-1">ALL DOCTOR</li></NavLink>
        <NavLink to="/about"><li className="py-1">ABOUT</li></NavLink>
        <NavLink to="/contact"><li className="py-1">CONTACT</li></NavLink>
      </ul>

      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-gray-500 text-white px-5 py-2 rounded-full font-light hidden md:block">
              Create account
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <UserButton afterSignOutUrl="/" />
          </div>
        </SignedIn>
      </div>
    </div>
  );
};

export default Navbar;
