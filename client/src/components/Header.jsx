import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

function Header() {
  const { user } = useUser();

  return (
    <header className="bg-indigo-600 text-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <h1 className="text-xl font-bold">BudgetWise</h1>

      {/* Navigation */}
      <nav className="space-x-6 hidden sm:flex">
        <Link to="/" className="hover:underline">Dashboard</Link>
        <Link to="/expense" className="hover:underline">Expenses</Link>
        <Link to="/report" className="hover:underline">Reports</Link>
      </nav>

      {/* Auth Section */}
      <div className="flex items-center space-x-4">
        <SignedIn>
          <p className="hidden sm:block font-medium">{user?.fullName}</p>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-white cursor-pointer text-indigo-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </header>
  );
}

export default Header;
