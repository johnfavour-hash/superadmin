import React, { useState } from "react";

interface Transaction {
  id: string;
  paymentFrom: string;
  paymentFor: string;
  amount: string;
  paymentMethod: string;
  date: string;
  status: "Succeeded" | "Pending" | "Declined";
}

const Payments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const transactions: Transaction[] = [
    {
      id: "06177646-46dd-...-90ae",
      paymentFrom: "Adina Boyd University of Persion",
      paymentFor: "School fees",
      amount: "₦230,000",
      paymentMethod: "Mastercard ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177646-46dd-...-9hae",
      paymentFrom: "Mina hope University of Persion",
      paymentFor: "School fees",
      amount: "₦230,000",
      paymentMethod: "Mastercard ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177646-46dd-...-8hae",
      paymentFrom: "Michael Ali University of Persion",
      paymentFor: "Departmental dues",
      amount: "₦45,000",
      paymentMethod: "Visa ••••7845",
      date: "23-08-2025",
      status: "Pending",
    },
    {
      id: "06177656-46dd-...-90ae",
      paymentFrom: "Frank Isai University of Lagos",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Bank transfer",
      date: "23-08-2025",
      status: "Declined",
    },
    {
      id: "06177646-46dd-...-blae",
      paymentFrom: "Freda Mark University of Persion",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Bank transfer",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177646-46dd-...-blae",
      paymentFrom: "Noad Grace University of Ilorin",
      paymentFor: "Course registration",
      amount: "₦45,000",
      paymentMethod: "Bank transfer",
      date: "23-08-2025",
      status: "Declined",
    },
    {
      id: "06177646-46dd-...-8hae",
      paymentFrom: "Shayin Pe University of Persion",
      paymentFor: "Departmental dues",
      amount: "₦45,000",
      paymentMethod: "Visa ••••7845",
      date: "23-08-2025",
      status: "Declined",
    },
    {
      id: "06177646-46dd-...-blae",
      paymentFrom: "Leer Lue Hali-Hali University",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Mastercard ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177646-46dd-...-blae",
      paymentFrom: "Sharim Jay University of Mississippi",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Mastercard ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177646-46dd-...-90ae",
      paymentFrom: "Friedii Ligand University of Lagos",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Mastercard ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
    {
      id: "06177664-46dd-...-8hae",
      paymentFrom: "Frank Hamid Baldwin University",
      paymentFor: "School fees",
      amount: "₦240,000",
      paymentMethod: "Visa ••••7845",
      date: "23-08-2025",
      status: "Succeeded",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Succeeded":
        return { bg: "#D1FAE5", text: "#059669", label: "Succeeded" };
      case "Pending":
        return { bg: "#FEF3C7", text: "#D97706", label: "Pending" };
      case "Declined":
        return { bg: "#FEE2E2", text: "#DC2626", label: "Declined" };
      default:
        return { bg: "#F3F4F6", text: "#6B7280", label: status };
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    if (method.includes("Visa")) {
      return "/assets/visa logo.png";
    } else if (method.includes("Mastercard")) {
      return "/assets/master.png";
    }
    return null;
  };

  const filteredTransactions = transactions.filter(
    (t) =>
      t.paymentFrom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.amount.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div style={{ padding: "32px" }}>
      {/* Header */}
      <div
        style={{
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <img
          src="/assets/payment.png"
          alt="Payment Icon"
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
          Transaction History Samples
        </h1>
      </div>

      {/* Total Revenue Card */}
      <div
        style={{
          backgroundColor: "#EDE9FE",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <img
          src="/assets/payment.png"
          alt="Payment"
          style={{
            width: "60px",
            height: "60px",
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            borderRadius: "12px",
            padding: "8px",
            boxSizing: "border-box",
            objectFit: "contain",
            flexShrink: 0,
          }}
        />
        <div>
          <p
            style={{
              fontSize: "14px",
              color: "#6B7280",
              margin: "0 0 4px 0",
              fontWeight: "500",
            }}
          >
            Total Revenue Generated
          </p>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#111827",
              margin: "0",
            }}
          >
            ₦28,000,000
          </h2>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: "250px",
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              position: "absolute",
              left: "12px",
              color: "#9CA3AF",
              pointerEvents: "none",
            }}
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search by name, email or code"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 16px 10px 40px",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              fontSize: "14px",
              fontFamily: "inherit",
              transition: "all 0.2s",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#3B82F6";
              e.currentTarget.style.boxShadow =
                "0 0 0 3px rgba(59, 130, 246, 0.1)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "#E5E7EB";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>

        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 16px",
            backgroundColor: "white",
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            color: "#6B7280",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#F9FAFB";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "white";
          }}
          onClick={() => setFilterOpen(!filterOpen)}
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
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
          Filter
        </button>

        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 16px",
            backgroundColor: "#3B82F6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#2563EB";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#3B82F6";
          }}
        >
          <span style={{ fontSize: "16px" }}>⬇️</span>
          Export
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid #E5E7EB",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#F9FAFB",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                <input
                  type="checkbox"
                  style={{
                    width: "18px",
                    height: "18px",
                    cursor: "pointer",
                    accentColor: "#3B82F6",
                  }}
                />
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Transaction Id
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Payment from
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Payment for
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Amount
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Payment method
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Date
              </th>
              <th
                style={{
                  padding: "16px",
                  textAlign: "left",
                  fontWeight: "600",
                  color: "#6B7280",
                  fontSize: "13px",
                }}
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction, index) => {
              const statusColor = getStatusColor(transaction.status);
              return (
                <tr
                  key={index}
                  style={{
                    borderBottom: "1px solid #E5E7EB",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#F9FAFB";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "white";
                  }}
                >
                  <td style={{ padding: "16px", textAlign: "left" }}>
                    <input
                      type="checkbox"
                      style={{
                        width: "18px",
                        height: "18px",
                        cursor: "pointer",
                        accentColor: "#3B82F6",
                      }}
                    />
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#6B7280",
                      fontFamily: "monospace",
                      fontSize: "12px",
                    }}
                  >
                    {transaction.id}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#111827",
                      fontWeight: "500",
                    }}
                  >
                    {transaction.paymentFrom}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#6B7280",
                    }}
                  >
                    {transaction.paymentFor}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#111827",
                      fontWeight: "600",
                    }}
                  >
                    {transaction.amount}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#6B7280",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {getPaymentMethodIcon(transaction.paymentMethod) && (
                        <img
                          src={getPaymentMethodIcon(transaction.paymentMethod)!}
                          alt={transaction.paymentMethod}
                          style={{
                            height: "20px",
                            objectFit: "contain",
                          }}
                        />
                      )}
                      <span>{transaction.paymentMethod}</span>
                    </div>
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "left",
                      color: "#6B7280",
                    }}
                  >
                    {transaction.date}
                  </td>
                  <td style={{ padding: "16px", textAlign: "left" }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        backgroundColor: statusColor.bg,
                        color: statusColor.text,
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      {statusColor.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "24px",
          fontSize: "14px",
          color: "#6B7280",
        }}
      >
        <span>Showing 1-11 of 100</span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            style={{
              padding: "8px 12px",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              backgroundColor: "white",
              cursor: "pointer",
              color: "#6B7280",
            }}
          >
            ←
          </button>
          <button
            style={{
              padding: "8px 12px",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              backgroundColor: "#3B82F6",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            1
          </button>
          <button
            style={{
              padding: "8px 12px",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              backgroundColor: "white",
              cursor: "pointer",
              color: "#6B7280",
            }}
          >
            2
          </button>
          <button
            style={{
              padding: "8px 12px",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              backgroundColor: "white",
              cursor: "pointer",
              color: "#6B7280",
            }}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payments;
