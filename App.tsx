import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import University from "./pages/University";
import Payments from "./pages/Payments";
import SystemSettings from "./pages/SystemSettings";
import Notifications from "./pages/Notifications";
import ActivityLog from "./pages/ActivityLog";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import VerificationCode from "./pages/VerificationCode";
import ResetPassword from "./pages/ResetPassword";
import ResetSuccess from "./pages/ResetSuccess";

type AuthStep =
  | "login"
  | "forgotPassword"
  | "verification"
  | "resetPassword"
  | "resetSuccess"
  | "dashboard";

const App: React.FC = () => {
  const [authStep, setAuthStep] = useState<AuthStep>("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [resetEmail, setResetEmail] = useState("");

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile === false) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setAuthStep("dashboard");
    setActivePage("dashboard");
  };

  const handleForgotPasswordClick = () => {
    setAuthStep("forgotPassword");
  };

  const handleSendCode = (email: string) => {
    setResetEmail(email);
    setAuthStep("verification");
  };

  const handleCodeVerified = () => {
    setAuthStep("resetPassword");
  };

  const handlePasswordReset = () => {
    setAuthStep("resetSuccess");
  };

  const handleResetSuccess = () => {
    setAuthStep("login");
    setResetEmail("");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthStep("login");
    setActivePage("dashboard");
  };

  const handleBackToLogin = () => {
    setAuthStep("login");
    setResetEmail("");
  };

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "university":
        return <University />;
      case "payments":
        return <Payments />;
      case "notifications":
        return <Notifications />;
      case "activity-log":
        return <ActivityLog />;
      case "system-settings":
        return <SystemSettings />;
      default:
        return <Dashboard />;
    }
  };

  const handleNavigation = (page: string) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  // Authentication Flow
  if (!isAuthenticated) {
    switch (authStep) {
      case "login":
        return (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onForgotPasswordClick={handleForgotPasswordClick}
          />
        );
      case "forgotPassword":
        return (
          <ForgotPassword
            onCodeSent={handleSendCode}
            onBackClick={handleBackToLogin}
          />
        );
      case "verification":
        return (
          <VerificationCode
            email={resetEmail}
            onCodeVerified={handleCodeVerified}
            onResendCode={() => handleSendCode(resetEmail)}
          />
        );
      case "resetPassword":
        return <ResetPassword onPasswordReset={handlePasswordReset} />;
      case "resetSuccess":
        return <ResetSuccess onContinue={handleResetSuccess} />;
      default:
        return (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onForgotPasswordClick={handleForgotPasswordClick}
          />
        );
    }
  }

  // Main Dashboard
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#F9FAFB",
        position: "relative",
      }}
    >
      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onPageChange={handleNavigation}
        logoSrc="/assets/logo.png"
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onLogout={handleLogout}
      />

      {/* Overlay for mobile */}
      {sidebarOpen && isMobile && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 12,
          }}
        />
      )}

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          marginLeft: isMobile ? "0" : "256px",
          transition: "margin-left 0.3s ease-in-out",
          width: isMobile ? "100%" : "auto",
        }}
      >
        <Topbar
          isMobile={isMobile}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onLogout={handleLogout}
        />

        <main
          style={{
            flex: 1,
            overflow: "auto",
          }}
        >
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
