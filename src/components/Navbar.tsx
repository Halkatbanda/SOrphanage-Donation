import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Heart, LogIn, UserPlus, Menu, LogOut, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/" },
    {name:"Dashboard", path:"/donor-dashboard"},
    { name: "Browse Donations", path: "/browse" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const dashboardItems = [
    { name: "Donor Dashboard", path: "/donor-dashboard", role: "donor" },
    { name: "Orphanage Dashboard", path: "/orphanage-dashboard", role: "orphanage" },
    { name: "Admin Dashboard", path: "/admin-dashboard", role: "admin" },
  ];

  return (
    <nav className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => navigate("/")}
          >
            <div className="bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              DonateConnect
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/profile")}
                  className="gap-2"
                >
                  <UserIcon className="h-4 w-4" />
                  Profile
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={handleLogout}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/login")}
                  className="gap-2"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
                <Button onClick={() => navigate("/register")} className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  Register
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    DonateConnect
                  </SheetTitle>
                  <SheetDescription>
                    Connecting hearts through donations
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-8 space-y-4">
                  {navItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        navigate(item.path);
                        setIsOpen(false);
                      }}
                      className={`block w-full text-left py-2 px-3 rounded-lg transition-colors ${
                        location.pathname === item.path
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                  <div className="pt-4 space-y-2">
                    {user ? (
                      <>
                        <Button 
                          variant="outline" 
                          className="w-full gap-2"
                          onClick={() => {
                            navigate("/profile");
                            setIsOpen(false);
                          }}
                        >
                          <UserIcon className="h-4 w-4" />
                          Profile
                        </Button>
                        <Button 
                          variant="outline"
                          className="w-full gap-2"
                          onClick={() => {
                            handleLogout();
                            setIsOpen(false);
                          }}
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          variant="outline" 
                          className="w-full gap-2"
                          onClick={() => {
                            navigate("/login");
                            setIsOpen(false);
                          }}
                        >
                          <LogIn className="h-4 w-4" />
                          Login
                        </Button>
                        <Button 
                          className="w-full gap-2"
                          onClick={() => {
                            navigate("/register");
                            setIsOpen(false);
                          }}
                        >
                          <UserPlus className="h-4 w-4" />
                          Register
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;