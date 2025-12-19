import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { REVENUE_DATA } from "../constants";
import { CheckCircleIcon, CloseIcon } from "@chakra-ui/icons";

const StatCard: React.FC<{
  title: string;
  value: number;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
  isMobile?: boolean;
}> = ({ title, value, icon, bgColor, isMobile }) => (
  <div
    style={{
      padding: isMobile ? "16px" : "24px",
      borderRadius: "12px",
      backgroundColor: bgColor,
      display: "flex",
      alignItems: "center",
      gap: isMobile ? "12px" : "16px",
    }}
  >
    <div
      style={{
        padding: isMobile ? "8px" : "12px",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        borderRadius: "8px",
        backdropFilter: "blur(4px)",
        color: "#1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div style={{ minWidth: 0 }}>
      <p
        style={{
          fontSize: isMobile ? "12px" : "14px",
          fontWeight: 500,
          color: "#4b5563",
          marginBottom: "4px",
          margin: 0,
        }}
      >
        {title}
      </p>
      <h3
        style={{
          fontSize: isMobile ? "24px" : "30px",
          fontWeight: 700,
          color: "#111827",
          margin: 0,
        }}
      >
        {value}
      </h3>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = React.useState(
    window.innerWidth >= 768 && window.innerWidth < 1024,
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const padding = isMobile ? "16px" : "32px";
  const chartHeight = isMobile ? 200 : 256;

  return (
    <div
      style={{
        padding: padding,
        backgroundColor: "#f9fafb",
        minHeight: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? "16px" : "32px",
        }}
      >
        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "repeat(2, 1fr)"
                : "repeat(3, 1fr)",
            gap: isMobile ? "12px" : "24px",
            width: "100%",
          }}
        >
          <StatCard
            title="Total Number of Universities"
            value={50}
            icon={
              <img
                src="/assets/university.png"
                alt="University"
                style={{
                  width: isMobile ? "24px" : "28px",
                  height: isMobile ? "24px" : "28px",
                  objectFit: "contain",
                }}
              />
            }
            bgColor="#fed7aa"
            iconColor="#ea580c"
            isMobile={isMobile}
          />
          <StatCard
            title="Active Subscriptions"
            value={38}
            icon={
              <img
                src="/assets/payment.png"
                alt="Subscriptions"
                style={{
                  width: isMobile ? "24px" : "28px",
                  height: isMobile ? "24px" : "28px",
                  objectFit: "contain",
                }}
              />
            }
            bgColor="#dcfce7"
            iconColor="#16a34a"
            isMobile={isMobile}
          />
          <StatCard
            title="Inactive Subscriptions"
            value={12}
            icon={
              <img
                src="/assets/bank.png"
                alt="Inactive"
                style={{
                  width: isMobile ? "24px" : "28px",
                  height: isMobile ? "24px" : "28px",
                  objectFit: "contain",
                }}
              />
            }
            bgColor="#fee2e2"
            iconColor="#dc2626"
            isMobile={isMobile}
          />
        </div>

        {/* Charts Row */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isMobile ? "16px" : "24px",
            width: "100%",
          }}
        >
          {/* Chart 1 */}
          <div
            style={{
              width: "100%",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              border: "1px solid #f3f4f6",
              padding: isMobile ? "16px" : "24px",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <h3
              style={{
                fontSize: isMobile ? "13px" : "14px",
                fontWeight: 600,
                color: "#111827",
                marginBottom: isMobile ? "16px" : "24px",
                margin: 0,
              }}
            >
              Revenue Growth
            </h3>
            <div
              style={{
                height: chartHeight,
                width: "100%",
                minWidth: 0,
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={REVENUE_DATA}
                  margin={{
                    top: 5,
                    right: isMobile ? 10 : 30,
                    left: isMobile ? -20 : 0,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />
                  <XAxis
                    dataKey="year"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: isMobile ? 10 : 12,
                      fill: "#6B7280",
                    }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: isMobile ? 10 : 12,
                      fill: "#6B7280",
                    }}
                    width={isMobile ? 30 : 40}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      fontSize: isMobile ? "12px" : "14px",
                    }}
                  />
                  <Line
                    type="linear"
                    dataKey="revenue"
                    stroke="#4ADE80"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: isMobile ? 3 : 4, fill: "#22C55E" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2 */}
          <div
            style={{
              width: "100%",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              border: "1px solid #f3f4f6",
              padding: isMobile ? "16px" : "24px",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <h3
              style={{
                fontSize: isMobile ? "13px" : "14px",
                fontWeight: 600,
                color: "#111827",
                marginBottom: isMobile ? "16px" : "24px",
                margin: 0,
              }}
            >
              Revenue Growth
            </h3>
            <div
              style={{
                height: chartHeight,
                width: "100%",
                minWidth: 0,
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={REVENUE_DATA}
                  margin={{
                    top: 5,
                    right: isMobile ? 10 : 30,
                    left: isMobile ? -20 : 0,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />
                  <XAxis
                    dataKey="year"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: isMobile ? 10 : 12,
                      fill: "#6B7280",
                    }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: isMobile ? 10 : 12,
                      fill: "#6B7280",
                    }}
                    width={isMobile ? 30 : 40}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      fontSize: isMobile ? "12px" : "14px",
                    }}
                  />
                  <Line
                    type="linear"
                    dataKey="revenue"
                    stroke="#4ADE80"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: isMobile ? 3 : 4, fill: "#22C55E" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
