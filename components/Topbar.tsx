import React from "react";
import { BellIcon, HamburgerIcon, CloseIcon } from "@chakra-ui/icons";

interface TopbarProps {
  isMobile?: boolean;
  sidebarOpen?: boolean;
  setSidebarOpen?: (open: boolean) => void;
  onLogout?: () => void;
}

const Topbar: React.FC<TopbarProps> = ({
  isMobile = false,
  sidebarOpen = false,
  setSidebarOpen,
  onLogout,
}) => {
  return (
    <header
      style={{
        height: isMobile ? "56px" : "64px",
        backgroundColor: "white",
        borderBottom: "1px solid #f3f4f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: isMobile ? "16px" : "32px",
        paddingRight: isMobile ? "16px" : "32px",
        position: "sticky",
        top: 0,
        zIndex: 10,
        gap: isMobile ? "12px" : "24px",
      }}
    >
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen?.(!sidebarOpen)}
          style={{
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#6b7280",
            transition: "all 0.2s ease-in-out",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#374151";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
          }}
        >
          {sidebarOpen ? (
            <CloseIcon w={6} h={6} />
          ) : (
            <HamburgerIcon w={6} h={6} />
          )}
        </button>
      )}

      {/* Search Section */}
      <div
        style={{
          flex: isMobile ? 1 : 0,
          width: isMobile ? "100%" : "384px",
          position: "relative",
          minWidth: 0,
        }}
      >
        <input
          type="text"
          placeholder={isMobile ? "Search..." : "Search"}
          style={{
            width: "100%",
            paddingLeft: "16px",
            paddingRight: "40px",
            paddingTop: isMobile ? "6px" : "8px",
            paddingBottom: isMobile ? "6px" : "8px",
            borderRadius: "9999px",
            backgroundColor: "white",
            border: "1px solid #f3f4f6",
            fontSize: isMobile ? "13px" : "14px",
            outline: "none",
            transition: "all 0.2s ease-in-out",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "#93c5fd";
            e.currentTarget.style.boxShadow =
              "0 0 0 2px rgba(59, 130, 246, 0.1)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "#f3f4f6";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
      </div>

      {/* Right Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? "12px" : "24px",
          flexShrink: 0,
        }}
      >
        {/* Notification Bell */}
        <button
          style={{
            position: "relative",
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            padding: isMobile ? "4px" : "0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease-in-out",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#374151";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget.querySelector("svg") as SVGElement).style.color =
              "#6b7280";
          }}
        >
          <BellIcon
            w={isMobile ? 4.5 : 5}
            h={isMobile ? 4.5 : 5}
            color="#6b7280"
          />
          <span
            style={{
              position: "absolute",
              top: isMobile ? "-2px" : "-4px",
              right: isMobile ? "-2px" : "-2px",
              width: "8px",
              height: "8px",
              backgroundColor: "#ef4444",
              borderRadius: "50%",
              border: "1px solid white",
            }}
          />
        </button>

        {/* Grid Button - Hidden on very small screens */}
        {!isMobile && (
          <button
            style={{
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease-in-out",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#374151";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget.querySelector("svg") as SVGElement).style.color =
                "#6b7280";
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6B7280"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
        )}

        {/* Divider - Hidden on mobile */}
        {!isMobile && (
          <div
            style={{
              width: "1px",
              height: "24px",
              backgroundColor: "#e5e7eb",
              margin: "0",
            }}
          />
        )}

        {/* User Profile Section - Responsive */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? "8px" : "12px",
            paddingLeft: isMobile ? "0" : "24px",
            minWidth: 0,
          }}
        >
          <div
            style={{
              width: isMobile ? "28px" : "32px",
              height: isMobile ? "28px" : "32px",
              borderRadius: "50%",
              backgroundColor: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: 500,
              flexShrink: 0,
              fontSize: isMobile ? "14px" : "16px",
            }}
          >
            A
          </div>
          {!isMobile && (
            <button
              onClick={onLogout}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                minWidth: 0,
              }}
            >
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#111827",
                    lineHeight: 1.2,
                    margin: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  Super Admin
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#6b7280",
                    lineHeight: 1.2,
                    margin: "4px 0 0 0",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  super@speedlinkng.com
                </p>
              </div>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
