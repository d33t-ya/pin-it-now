import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Compass, User, Sun, Moon, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import FamilyPinLogo from "@/components/FamilyPinLogo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Admin emails - hardcoded for automatic admin assignment
const ADMIN_EMAILS = [
  "lawv159@uw.edu",
  "deets.ry@gmail.com",
  "dazaara87@gmail.com",
  "khalid23@uw.edu",
  "aracelixdaza@gmail.com",
  "whatlife67@gmail.com",
  "solimpola@gmail.com",
  "bhuang97@uw.edu"
];

// LOGIN DISABLED - set to true to disable
const LOGIN_DISABLED = false;

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    
    if (!LOGIN_DISABLED) {
      checkUser();
    }
  }, []);

  const checkUser = async () => {
    try {
      const currentUser = await base44.auth.me();
      
      // Update last login
      const lastLogin = new Date().toISOString();
      await base44.auth.updateMe({ 
        last_login: lastLogin,
        login_count: (currentUser.login_count || 0) + 1
      });
      
      setUser(currentUser);
    } catch (error) {
      // User not logged in - allow browsing
      setUser(null);
    }
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = async () => {
    toast.success("Logged out");
    await base44.auth.logout(createPageUrl("Landing"));
  };

  const isActive = (pageName) => {
    return location.pathname === createPageUrl(pageName);
  };

  const isOrganizer = user?.user_type === "organizer";
  const isAdmin = user?.role === "admin" || (user?.email && ADMIN_EMAILS.includes(user.email));

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff3d2] via-[#fff3d2] to-[#ffe9b8] dark:from-[#134766] dark:via-[#1a4161] dark:to-[#0d2d3d] transition-colors duration-700">
      {/* Navigation */}
      <motion.nav 
        className="sticky top-0 z-50 backdrop-blur-2xl bg-[#fff3d2]/40 dark:bg-[#1a4161]/40 border-b border-[#1a4161]/30 dark:border-[#fff3d2]/30"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl("Landing")} className="flex items-center gap-3 group">
              <motion.div 
                className="w-12 h-12 flex items-center justify-center relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FamilyPinLogo className="w-16 h-16" />
              </motion.div>
              <motion.span 
                className="text-2xl font-bold text-[#1a4161] dark:text-[#fff3d2]"
                whileHover={{ scale: 1.05 }}
              >
                Pin It Now
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-3">
              <NavButton 
                to="Discover" 
                icon={Compass} 
                label="Discover" 
                isActive={isActive("Discover")}
              />
              {!LOGIN_DISABLED && isOrganizer && user && (
                <NavButton 
                  to="PostEvent" 
                  icon={Plus} 
                  label="Post Event" 
                  isActive={isActive("PostEvent")}
                />
              )}
              {!LOGIN_DISABLED && isAdmin && user && (
                <NavButton 
                  to="AdminDashboard" 
                  icon={Plus} 
                  label="Admin" 
                  isActive={isActive("AdminDashboard")}
                  isAdmin
                />
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggleDarkMode}
                className="p-3 rounded-2xl clay-surface interactive-clay"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Sun className="w-5 h-5 text-[#fff3d2]" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Moon className="w-5 h-5 text-[#1a4161]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
              
              {/* User Menu */}
              {!LOGIN_DISABLED && user && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.button
                      className="p-3 rounded-2xl clay-surface interactive-clay relative"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <User className="w-5 h-5 text-[#1a4161] dark:text-[#fff3d2]" />
                      {(isOrganizer || isAdmin) && (
                        <motion.div 
                          className={`absolute -top-1 -right-1 w-3 h-3 ${isAdmin ? 'bg-red-500' : 'bg-[#134766]'} rounded-full border-2 border-white dark:border-[#1a4161]`}
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64 clay-card rounded-3xl p-2 border-none" align="end">
                    <DropdownMenuLabel className="px-3 py-2">
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#1a4161] dark:text-[#fff3d2]">{user.full_name || "User"}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">{user.email}</span>
                        {isAdmin && (
                          <span className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                            Admin Access
                          </span>
                        )}
                        {isOrganizer && !isAdmin && (
                          <span className="text-xs text-[#134766] dark:text-[#fff3d2] mt-2 flex items-center gap-1">
                            <div className="w-2 h-2 bg-[#134766] rounded-full animate-pulse" />
                            Organizer
                          </span>
                        )}
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-[#1a4161]/50 dark:bg-[#fff3d2]/50" />
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl("MyEvents")} className="w-full cursor-pointer rounded-2xl px-3 py-2 hover:bg-[#1a4161]/10 dark:hover:bg-[#fff3d2]/10">
                        My Events
                      </Link>
                    </DropdownMenuItem>
                    {isOrganizer && (
                      <DropdownMenuItem asChild>
                        <Link to={createPageUrl("PostEvent")} className="w-full cursor-pointer rounded-2xl px-3 py-2 hover:bg-[#1a4161]/10 dark:hover:bg-[#fff3d2]/10">
                          Create Event
                        </Link>
                      </DropdownMenuItem>
                    )}
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to={createPageUrl("AdminDashboard")} className="w-full cursor-pointer text-red-600 rounded-2xl px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/30">
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator className="bg-[#1a4161]/50 dark:bg-[#fff3d2]/50" />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400 cursor-pointer rounded-2xl px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/30">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Mobile Menu Toggle */}
              <motion.button
                className="md:hidden p-3 rounded-2xl clay-surface interactive-clay"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden clay-card mx-4 mb-4 p-4 rounded-3xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-2">
                <MobileNavButton 
                  to="Discover" 
                  icon={Compass} 
                  label="Discover" 
                  isActive={isActive("Discover")}
                  onClick={() => setMobileMenuOpen(false)}
                />
                {!LOGIN_DISABLED && isOrganizer && user && (
                  <MobileNavButton 
                    to="PostEvent" 
                    icon={Plus} 
                    label="Post Event" 
                    isActive={isActive("PostEvent")}
                    onClick={() => setMobileMenuOpen(false)}
                  />
                )}
                {!LOGIN_DISABLED && isAdmin && user && (
                  <MobileNavButton 
                    to="AdminDashboard" 
                    icon={Plus} 
                    label="Admin" 
                    isActive={isActive("AdminDashboard")}
                    onClick={() => setMobileMenuOpen(false)}
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <motion.main 
        className="page-transition"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>

      {/* Mobile Bottom Nav */}
      {!LOGIN_DISABLED && (
        <motion.div 
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#fff3d2]/60 dark:bg-[#1a4161]/60 border-t border-[#1a4161]/30 dark:border-[#fff3d2]/30"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="flex justify-around items-center h-20 px-4">
            <BottomNavButton to="Discover" icon={Compass} label="Discover" isActive={isActive("Discover")} />
            {isOrganizer && user && (
              <BottomNavButton to="PostEvent" icon={Plus} label="Post" isActive={isActive("PostEvent")} />
            )}
            {user && (
              <BottomNavButton to="MyEvents" icon={User} label="My Events" isActive={isActive("MyEvents")} />
            )}
            {isAdmin && user && (
              <BottomNavButton to="AdminDashboard" icon={Plus} label="Admin" isActive={isActive("AdminDashboard")} />
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Navigation Button Component
function NavButton({ to, icon: Icon, label, isActive, isAdmin }) {
  return (
    <Link to={createPageUrl(to)}>
      <motion.button
        className={`
          px-6 py-3 rounded-2xl flex items-center gap-2 font-medium transition-all glossy
          ${isActive 
            ? 'clay-button' 
            : isAdmin
            ? 'clay-surface hover:shadow-md text-red-600 dark:text-red-400'
            : 'clay-surface hover:shadow-md text-[#1a4161] dark:text-[#fff3d2]'
          }
        `}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon className="w-4 h-4" />
        <span>{label}</span>
      </motion.button>
    </Link>
  );
}

// Mobile Nav Button Component
function MobileNavButton({ to, icon: Icon, label, isActive, onClick }) {
  return (
    <Link to={createPageUrl(to)} onClick={onClick}>
      <motion.button
        className={`
          w-full px-4 py-3 rounded-2xl flex items-center gap-3 font-medium glossy
          ${isActive 
            ? 'clay-button' 
            : 'clay-surface text-[#1a4161] dark:text-[#fff3d2]'
          }
        `}
        whileHover={{ scale: 1.02, x: 5 }}
        whileTap={{ scale: 0.98 }}
      >
        <Icon className="w-5 h-5" />
        <span>{label}</span>
      </motion.button>
    </Link>
  );
}

// Bottom Nav Button Component
function BottomNavButton({ to, icon: Icon, label, isActive }) {
  return (
    <Link to={createPageUrl(to)}>
      <motion.button
        className="flex flex-col items-center gap-1"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div 
          className={`p-3 rounded-2xl glossy ${isActive ? 'clay-button' : 'clay-surface'}`}
          animate={isActive ? { y: [-2, 2, -2] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon className={`w-5 h-5 ${isActive ? 'text-[#fff3d2]' : 'text-[#1a4161] dark:text-[#fff3d2]'}`} />
        </motion.div>
        <span className="text-xs text-[#1a4161] dark:text-[#fff3d2]">{label}</span>
      </motion.button>
    </Link>
  );
}