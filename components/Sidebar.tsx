import React from "react";
import { EditIcon, CloseIcon, HamburgerIcon, BellIcon } from "@chakra-ui/icons";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onPageChange?: (page: string) => void;
  logoSrc?: string;
  isOpen?: boolean;
  isMobile?: boolean;
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  setActivePage,
  onPageChange,
  logoSrc,
  isOpen = false,
  isMobile = false,
  onLogout,
}) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: EditIcon },
    { id: "university", label: "Universities", icon: HamburgerIcon },
    { id: "payments", label: "Payments", icon: EditIcon },
    { id: "notifications", label: "Notifications", icon: BellIcon },
    { id: "activity-log", label: "Activity Log", icon: EditIcon },
    { id: "system-settings", label: "System Settings", icon: EditIcon },
  ];

  const handleMenuClick = (id: string) => {
    setActivePage(id);
    if (onPageChange) {
      onPageChange(id);
    }
  };

  const sidebarWidth = isMobile ? "280px" : "256px";
  const isVisible = isMobile ? isOpen : true;

  return (
    <>
      {/* Desktop Sidebar */}
      {!isMobile && (
        <div
          style={{
            width: sidebarWidth,
            backgroundColor: "white",
            height: "100vh",
            borderRight: "1px solid #f3f4f6",
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            left: 0,
            top: 0,
            zIndex: 10,
            overflowY: "auto",
          }}
        >
          <SidebarContent
            logoSrc={logoSrc}
            menuItems={menuItems}
            activePage={activePage}
            onMenuClick={handleMenuClick}
            onLogout={onLogout}
          />
        </div>
      )}

      {/* Mobile Sidebar */}
      {isMobile && (
        <div
          style={{
            width: sidebarWidth,
            backgroundColor: "white",
            height: "100vh",
            borderRight: "1px solid #f3f4f6",
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            left: 0,
            top: 0,
            zIndex: 15,
            transform: isVisible ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.3s ease-in-out",
            overflowY: "auto",
          }}
        >
          <SidebarContent
            logoSrc={logoSrc}
            menuItems={menuItems}
            activePage={activePage}
            onMenuClick={handleMenuClick}
            isMobile={isMobile}
            onLogout={onLogout}
          />
        </div>
      )}
    </>
  );
};

interface SidebarContentProps {
  logoSrc?: string;
  menuItems: Array<{ id: string; label: string; icon: React.FC<any> }>;
  activePage: string;
  onMenuClick: (id: string) => void;
  isMobile?: boolean;
  onLogout?: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  logoSrc,
  menuItems,
  activePage,
  onMenuClick,
  isMobile = false,
  onLogout,
}) => {
  return (
    <>
      {/* Logo Section */}
      <div
        style={{
          padding: isMobile ? "20px 20px" : "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexShrink: 0,
        }}
      >
        {logoSrc && logoSrc !== "/assets/logo.png" ? (
          <img
            src={logoSrc}
            alt="SPEEDLINK Logo"
            style={{
              height: "48px",
              width: "auto",
              objectFit: "contain",
            }}
            onError={(e) => {
              // Fallback to text logo if image fails to load
              (e.currentTarget.style.display as any) = "none";
            }}
          />
        ) : (
          <img
            src="/assets/logo.png"
            alt="SPEEDLINK Logo"
            style={{
              height: "48px",
              width: "auto",
              objectFit: "contain",
            }}
            onError={(e) => {
              // Fallback to placeholder text if no logo available
              (e.currentTarget.style.display as any) = "none";
              const fallback = document.createElement("div");
              fallback.style.position = "relative";
              fallback.style.width = "40px";
              fallback.style.height = "40px";
              fallback.style.borderRadius = "8px";
              fallback.style.background =
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
              fallback.style.display = "flex";
              fallback.style.alignItems = "center";
              fallback.style.justifyContent = "center";
              fallback.style.color = "white";
              fallback.style.fontSize = "20px";
              fallback.style.fontWeight = "bold";
              fallback.style.flexShrink = "0";
              fallback.textContent = "S";
              e.currentTarget.parentElement?.appendChild(fallback);
            }}
          />
        )}
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              fontSize: isMobile ? "16px" : "18px",
              fontWeight: 700,
              color: "#1e3a8a",
              lineHeight: 1,
              margin: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            SPEEDLINK
          </h1>
          <p
            style={{
              fontSize: "10px",
              color: "#9ca3af",
              lineHeight: 1,
              margin: "4px 0 0 0",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Hi-Tech Solutions
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          paddingLeft: "16px",
          paddingRight: "16px",
          marginTop: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          minWidth: 0,
        }}
      >
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onMenuClick(item.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 16px",
                fontSize: isMobile ? "13px" : "14px",
                fontWeight: 500,
                borderRadius: "8px",
                backgroundColor: isActive ? "#f3f4f6" : "transparent",
                color: isActive ? "#1e3a8a" : "#6b7280",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s ease-in-out",
                minWidth: 0,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.target as HTMLButtonElement).style.backgroundColor =
                    "#f9fafb";
                  (e.target as HTMLButtonElement).style.color = "#111827";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.target as HTMLButtonElement).style.backgroundColor =
                    "transparent";
                  (e.target as HTMLButtonElement).style.color = "#6b7280";
                }
              }}
            >
              <IconComponent
                size={18}
                color={isActive ? "#1e3a8a" : "#d1d5db"}
                style={{ flexShrink: 0 }}
              />
              <span
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Sign Out */}
      <div
        style={{
          padding: "16px",
          borderTop: "1px solid #f3f4f6",
          flexShrink: 0,
        }}
      >
        <button
          onClick={onLogout}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 16px",
            fontSize: isMobile ? "13px" : "14px",
            fontWeight: 500,
            color: "#6b7280",
            backgroundColor: "transparent",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            transition: "all 0.2s ease-in-out",
            minWidth: 0,
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLButtonElement).style.color = "#dc2626";
            (e.target as HTMLButtonElement).style.backgroundColor = "#fee2e2";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLButtonElement).style.color = "#6b7280";
            (e.target as HTMLButtonElement).style.backgroundColor =
              "transparent";
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          <span
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Sign Out
          </span>
        </button>
      </div>
    </>
  );
};

export default Sidebar;
