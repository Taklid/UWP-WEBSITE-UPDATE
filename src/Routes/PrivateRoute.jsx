import React, { useContext, useState, useEffect, useMemo } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { Lock, ShieldAlert, Loader2 } from "lucide-react"; // আইকন ব্যবহারের জন্য
import { AuthContext } from "../Provider/AuthProvider";

// সুইটঅ্যালার্ট টোস্ট কনফিগারেশন (উন্নত UX-এর জন্য)
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});

const PrivateRoute = ({ children, requiredRole }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [alertShown, setAlertShown] = useState(false);

  // মাস্টার অ্যাডমিন ইমেইল লিস্ট
  const adminEmails = useMemo(() => [
    "taklidahammed007@gmail.com",
    "rahathossain200603@gmail.com"
  ], []);

  // ইউজারের রোল ভ্যালিডেশন লজিক
  const hasRequiredRole = useMemo(() => {
    if (!requiredRole) return true;
    if (!user) return false;

    // যদি অ্যাডমিন রোল চাওয়া হয়, তবে ডাটাবেজের role অথবা ইমেইল লিস্ট চেক করবে
    if (requiredRole === "admin") {
      return user.role === "admin" || adminEmails.includes(user?.email);
    }

    // অন্যান্য রোলের জন্য সাধারণ চেক
    return user.role === requiredRole;
  }, [user, requiredRole, adminEmails]);

  // পেজ চেঞ্জ হলে অ্যালার্ট স্টেট রিসেট করার জন্য
  useEffect(() => {
    setAlertShown(false);
  }, [location.pathname]);

  // 🌀 ১. উন্নত অ্যানিমেটেড লোডিং স্পিনার (Framer Motion)
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-lime-400 font-sans select-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="mb-4 text-lime-400"
        >
          <Loader2 size={50} className="animate-pulse" />
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-medium tracking-wide text-gray-400"
        >
          Securing connection, please wait...
        </motion.p>
      </div>
    );
  }

  // 🧩 ২. কনটেক্সট ফেইলর এরর হ্যান্ডলিং (Elegant UI)
  if (user === undefined) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-red-500 p-4">
        <ShieldAlert size={48} className="mb-2 animate-bounce" />
        <h2 className="text-xl font-bold mb-1">Authentication Error</h2>
        <p className="text-gray-400 text-sm mb-4">Failed to load user session.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Refresh Page
        </button>
      </div>
    );
  }

  // ✅ ৩. লগইন করা ইউজার এবং রোল চেকিং
  if (user) {
    if (requiredRole && !hasRequiredRole) {
      if (!alertShown) {
        setAlertShown(true);
        // বড় পপআপের বদলে কর্নারে সুন্দর টোস্ট নোটিফিকেশন
        Toast.fire({
          icon: "error",
          title: `Access Denied: ${requiredRole} access required!`
        });
      }
      return <Navigate to="/" replace />;
    }
    // সবকিছু ঠিক থাকলে কাঙ্ক্ষিত পেজটি রেন্ডার হবে (অ্যানিমেশনসহ)
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    );
  }

  // 🚫 ৪. ইউজার লগইন না থাকলে (Restricted Area Logic)
  if (location.pathname === "/login" || location.pathname === "/signin") {
    return null;
  }

  if (!alertShown) {
    setAlertShown(true);

    let timerInterval;
    Swal.fire({
      icon: "warning",
      title: "Login Required! 🔒",
      html: "You need to log in to access this premium area.<br/><br/>Redirecting to login page in <b>10</b> seconds...",
      timer: 10000,
      timerProgressBar: true,
      showCancelButton: true,
      confirmButtonText: "Login Now",
      cancelButtonText: "Go Back",
      confirmButtonColor: "#84cc16",
      cancelButtonColor: "#ef4444",
      reverseButtons: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      background: "#111827", // ডার্ক থিম ব্যাকগ্রাউন্ড
      color: "#fff",
      didOpen: () => {
        const b = Swal.getHtmlContainer().querySelector("b");
        timerInterval = setInterval(() => {
          if (b) {
            b.textContent = Math.ceil(Swal.getTimerLeft() / 1000);
          }
        }, 1000);
      },
      willClose: () => {
        clearInterval(timerInterval);
      }
    }).then((result) => {
      // ইউজার 'Login Now' চাপলে অথবা ৫ সেকেন্ড শেষ হয়ে গেলে অটোমেটিক লগইন পেজে যাবে
      if (result.isConfirmed || result.dismiss === Swal.DismissReason.timer) {
        navigate("/login", { state: { from: location } });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        navigate(-1); // ইউজার ক্যান্সেল করলে আগের পেজে ফেরত নিয়ে যাবে
      }
    });
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-center text-gray-500 flex flex-col items-center gap-2">
        <Lock size={32} className="text-gray-600 animate-pulse" />
        <p>Redirecting to authentication portal...</p>
      </div>
    </div>
  );
};

export default PrivateRoute;