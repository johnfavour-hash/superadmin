import React, { useState, useEffect } from "react";
import { UNIVERSITIES } from "../constants";
import { AddIcon, CloseIcon } from "@chakra-ui/icons";

const University: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredUniversities = UNIVERSITIES.filter(
    (uni) =>
      uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.code.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div style={{ padding: isMobile ? "16px" : "32px", minHeight: "100%" }}>
      {/* Header with Icon */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <img
          src="/assets/university.png"
          alt="University Icon"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "contain",
          }}
        />
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "700",
            color: "#111827",
            margin: "0",
          }}
        >
          Universities
        </h1>
      </div>

      {/* Action Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: isMobile ? "stretch" : "center",
          marginBottom: isMobile ? "16px" : "24px",
          gap: isMobile ? "12px" : "16px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search by name, email or code"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: isMobile ? "10px 12px" : "8px 16px",
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            fontSize: isMobile ? "13px" : "14px",
            width: isMobile ? "100%" : "320px",
            outline: "none",
            transition: "all 0.2s ease-in-out",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.currentTarget.style.boxShadow =
              "0 0 0 2px rgba(59, 130, 246, 0.1)";
            e.currentTarget.style.borderColor = "#93c5fd";
          }}
          onBlur={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "#e5e7eb";
          }}
        />
        <button
          onClick={() => setShowModal(true)}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: isMobile ? "10px 12px" : "8px 16px",
            borderRadius: "8px",
            fontSize: isMobile ? "12px" : "14px",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: isMobile ? "6px" : "8px",
            border: "none",
            cursor: "pointer",
            transition: "all 0.2s ease-in-out",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "#1d4ed8";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "#2563eb";
          }}
        >
          <AddIcon
            w={isMobile ? 3.5 : 4}
            h={isMobile ? 3.5 : 4}
            color="white"
          />
          <span>{isMobile ? "Add" : "Onboarding University"}</span>
        </button>
      </div>

      {/* Mobile Card View */}
      {isMobile ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {filteredUniversities.length === 0 ? (
            <div
              style={{
                padding: "24px",
                textAlign: "center",
                color: "#9ca3af",
                backgroundColor: "white",
                borderRadius: "12px",
                border: "1px solid #f3f4f6",
              }}
            >
              No universities found.
            </div>
          ) : (
            filteredUniversities.map((uni) => (
              <div
                key={uni.id}
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: "1px solid #f3f4f6",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#6b7280",
                        margin: "0 0 4px 0",
                      }}
                    >
                      {uni.code}
                    </p>
                    <p
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#111827",
                        margin: 0,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {uni.name}
                    </p>
                  </div>
                  <button
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#d1d5db",
                      padding: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#6b7280";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#d1d5db";
                    }}
                  >
                    <span style={{ fontSize: "18px" }}>⋯</span>
                  </button>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontSize: "12px",
                    paddingTop: "8px",
                    borderTop: "1px solid #f3f4f6",
                  }}
                >
                  <div>
                    <p style={{ margin: "0 0 2px 0", color: "#6b7280" }}>
                      Contact Person
                    </p>
                    <p
                      style={{
                        margin: 0,
                        color: "#111827",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {uni.contactPerson}
                    </p>
                  </div>
                  <div>
                    <p style={{ margin: "0 0 2px 0", color: "#6b7280" }}>
                      Email
                    </p>
                    <p
                      style={{
                        margin: 0,
                        color: "#4b5563",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {uni.email}
                    </p>
                  </div>
                  <div>
                    <p style={{ margin: "0 0 2px 0", color: "#6b7280" }}>
                      Phone
                    </p>
                    <p
                      style={{
                        margin: 0,
                        color: "#4b5563",
                        fontFamily: "monospace",
                        fontSize: "11px",
                      }}
                    >
                      {uni.phone}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "8px",
                    borderTop: "1px solid #f3f4f6",
                  }}
                >
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "white",
                      backgroundColor:
                        uni.status === "Certified" ? "#22c55e" : "#9ca3af",
                    }}
                  >
                    {uni.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Desktop Table View */
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #f3f4f6",
            overflowX: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "14px",
              minWidth: "800px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f9fafb" }}>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    width: "40px",
                  }}
                >
                  <input type="checkbox" />
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Code
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Name
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Contact Person
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Email
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Phone No
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Status
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "center",
                    fontWeight: 600,
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUniversities.map((uni) => (
                <tr
                  key={uni.id}
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (
                      e.currentTarget as HTMLTableRowElement
                    ).style.backgroundColor = "#f9fafb";
                  }}
                  onMouseLeave={(e) => {
                    (
                      e.currentTarget as HTMLTableRowElement
                    ).style.backgroundColor = "transparent";
                  }}
                >
                  <td style={{ padding: "16px" }}>
                    <input type="checkbox" />
                  </td>
                  <td style={{ padding: "16px", color: "#6b7280" }}>
                    {uni.code}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#111827",
                      fontWeight: 500,
                      maxWidth: "150px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {uni.name}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#4b5563",
                      maxWidth: "150px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {uni.contactPerson}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#4b5563",
                      maxWidth: "180px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {uni.email}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#4b5563",
                      fontSize: "12px",
                      fontFamily: "monospace",
                    }}
                  >
                    {uni.phone}
                  </td>
                  <td style={{ padding: "16px" }}>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "white",
                        backgroundColor:
                          uni.status === "Certified" ? "#22c55e" : "#9ca3af",
                        display: "inline-block",
                      }}
                    >
                      {uni.status}
                    </span>
                  </td>
                  <td style={{ padding: "16px", textAlign: "center" }}>
                    <button
                      style={{
                        backgroundColor: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "#d1d5db",
                        padding: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#6b7280";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#d1d5db";
                      }}
                    >
                      <span style={{ fontSize: "20px" }}>⋯</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUniversities.length === 0 && (
            <div
              style={{
                padding: "32px",
                textAlign: "center",
                color: "#9ca3af",
              }}
            >
              No universities found.
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            padding: isMobile ? "16px" : "0",
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: isMobile ? "20px" : "32px",
              width: "100%",
              maxWidth: isMobile ? "100%" : "512px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
              border: "1px solid #f3f4f6",
              position: "relative",
              maxHeight: isMobile ? "90vh" : "auto",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: isMobile ? "16px" : "24px",
              }}
            >
              <h2
                style={{
                  fontSize: isMobile ? "18px" : "20px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Onboarding University
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#6b7280",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#111827";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#6b7280";
                }}
              >
                <CloseIcon w={6} h={6} />
              </button>
            </div>

            {/* Form Fields */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: isMobile ? "12px" : "16px",
                marginBottom: isMobile ? "16px" : "24px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: isMobile ? "12px" : "13px",
                    fontWeight: 600,
                    color: "#111827",
                    marginBottom: "6px",
                  }}
                >
                  University Code
                </label>
                <input
                  type="text"
                  placeholder="Enter university code"
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    padding: isMobile ? "8px 12px" : "8px 16px",
                    borderRadius: "8px",
                    fontSize: isMobile ? "13px" : "14px",
                    outline: "none",
                    transition: "all 0.2s ease-in-out",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#93c5fd";
                    e.currentTarget.style.boxShadow =
                      "0 0 0 2px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: isMobile ? "12px" : "13px",
                    fontWeight: 600,
                    color: "#111827",
                    marginBottom: "6px",
                  }}
                >
                  University Name
                </label>
                <input
                  type="text"
                  placeholder="Enter university name"
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    padding: isMobile ? "8px 12px" : "8px 16px",
                    borderRadius: "8px",
                    fontSize: isMobile ? "13px" : "14px",
                    outline: "none",
                    transition: "all 0.2s ease-in-out",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#93c5fd";
                    e.currentTarget.style.boxShadow =
                      "0 0 0 2px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: isMobile ? "12px" : "13px",
                    fontWeight: 600,
                    color: "#111827",
                    marginBottom: "6px",
                  }}
                >
                  Contact Person
                </label>
                <input
                  type="text"
                  placeholder="Enter contact person name"
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    padding: isMobile ? "8px 12px" : "8px 16px",
                    borderRadius: "8px",
                    fontSize: isMobile ? "13px" : "14px",
                    outline: "none",
                    transition: "all 0.2s ease-in-out",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#93c5fd";
                    e.currentTarget.style.boxShadow =
                      "0 0 0 2px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: isMobile ? "12px" : "13px",
                    fontWeight: 600,
                    color: "#111827",
                    marginBottom: "6px",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    padding: isMobile ? "8px 12px" : "8px 16px",
                    borderRadius: "8px",
                    fontSize: isMobile ? "13px" : "14px",
                    outline: "none",
                    transition: "all 0.2s ease-in-out",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#93c5fd";
                    e.currentTarget.style.boxShadow =
                      "0 0 0 2px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: isMobile ? "12px" : "13px",
                    fontWeight: 600,
                    color: "#111827",
                    marginBottom: "6px",
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    padding: isMobile ? "8px 12px" : "8px 16px",
                    borderRadius: "8px",
                    fontSize: isMobile ? "13px" : "14px",
                    outline: "none",
                    transition: "all 0.2s ease-in-out",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#93c5fd";
                    e.currentTarget.style.boxShadow =
                      "0 0 0 2px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: isMobile ? "8px" : "12px",
              }}
            >
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: isMobile ? "8px 12px" : "8px 16px",
                  fontSize: isMobile ? "12px" : "14px",
                  fontWeight: 500,
                  color: "#111827",
                  backgroundColor: "#f3f4f6",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "#e5e7eb";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "#f3f4f6";
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  padding: isMobile ? "8px 12px" : "8px 16px",
                  fontSize: isMobile ? "12px" : "14px",
                  fontWeight: 500,
                  color: "white",
                  backgroundColor: "#2563eb",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "#1d4ed8";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "#2563eb";
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default University;
