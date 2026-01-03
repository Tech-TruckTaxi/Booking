import {
  Row,
  Col,
  Card,
  Statistic,
  Typography,
  Divider,
  Grid,
  Tooltip as AntTooltip,
} from "antd";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
  YAxis,
  XAxis,
  Legend,
} from "recharts";
import {
  CheckCircleOutlined,
  CarOutlined,
  FileAddOutlined,
  QuestionCircleOutlined,
  StopOutlined,
} from "@ant-design/icons";
import { useState } from "react";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const COLORS = ["#7c3aed", "#06b6d4", "#facc15", "#fb923c", "#34d399"];

const cardData = [
  {
    title: "New Booking",
    value: 112893,
    icon: <FileAddOutlined />,
    color: "#7c3aed",
  },
  { title: "On Trip", value: 3421, icon: <CarOutlined />, color: "#06b6d4" },
  {
    title: "Completed",
    value: 52890,
    icon: <CheckCircleOutlined />,
    color: "#10b981",
  },
  {
    title: "Enquiry",
    value: "76%",
    icon: <QuestionCircleOutlined />,
    color: "#fb923c",
  },
  { title: "Cancelled", value: 482, icon: <StopOutlined />, color: "#ef4444" },
];

const lineData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4780 },
  { month: "May", revenue: 5890 },
];

const barData = [
  { name: "Mon", bookings: 40 },
  { name: "Tue", bookings: 30 },
  { name: "Wed", bookings: 20 },
  { name: "Thu", bookings: 27 },
  { name: "Fri", bookings: 18 },
];

const pieData = [
  { name: "New User", value: 60 },
  { name: "Old Users", value: 40 },
];

const areaData = [
  { time: "8AM", visits: 200 },
  { time: "10AM", visits: 400 },
  { time: "12PM", visits: 300 },
  { time: "2PM", visits: 500 },
  { time: "4PM", visits: 250 },
];

const Dashboard = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredChart, setHoveredChart] = useState<string | null>(null);
  const screens = useBreakpoint();

  const cardStyle = {
    borderRadius: 16,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    backdropFilter: "blur(8px)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const chartCardProps = (key: string) => ({
    style: {
      ...cardStyle,
      ...(hoveredChart === key
        ? { transform: "scale(1.02)", boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }
        : {}),
    },
    onMouseEnter: () => setHoveredChart(key),
    onMouseLeave: () => setHoveredChart(null),
    bodyStyle: { padding: 16 },
  });

  return (
    <div
      style={{
        padding: screens.xs ? 12 : 24,
        background: "#f4f6fa",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        overflowX: "hidden",
      }}
    >
      <Title
        level={3}
        style={{
          marginBottom: 20,
          fontWeight: 800,
          color: "#1f2937",
        }}
      >
        📊 Dashboard Overview
      </Title>

      {/* Stat Cards */}
      <Row gutter={[16, 16]} justify="space-between">
        {cardData.map((item, index) => (
          <Col
            key={index}
            xs={24}
            sm={12}
            md={8}
            lg={6}
            xl={4}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <Card
              style={{
                ...cardStyle,
                background: item.color,
                color: "white",
                transform: hoveredCard === index ? "translateY(-5px)" : "none",
              }}
              bodyStyle={{ padding: 20 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <Text style={{ color: "#ffffffcc", fontSize: 13 }}>
                    {item.title}
                  </Text>
                  <Title
                    level={3}
                    style={{ color: "white", marginTop: 8, marginBottom: 0 }}
                  >
                    {item.value}
                  </Title>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "50%",
                    padding: 10,
                    fontSize: 22,
                    color: "#fff",
                  }}
                >
                  {item.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts */}
      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card
            {...chartCardProps("line")}
            title={<Title level={4}>📈 Revenue Trend</Title>}
          >
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `$${v}`} />
                <Tooltip formatter={(v) => `$${v}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            {...chartCardProps("bar")}
            title={<Title level={4}>📅 Bookings Per Day</Title>}
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => `${v} bookings`} />
                <Legend />
                <Bar dataKey="bookings" fill="#fb923c" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        <Col xs={24} md={12} lg={8}>
          <Card
            {...chartCardProps("pie")}
            title={<Title level={4}>👥 Users Overview</Title>}
          >
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) =>
                    `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v} users`} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} md={12} lg={8}>
          <Card
            {...chartCardProps("radial")}
            title={<Title level={4}>🚗 Available Vehicles</Title>}
          >
            <div style={{ position: "relative", height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="40%"
                  outerRadius="90%"
                  barSize={12}
                  data={[{ name: "Available", value: 125, fill: "#10b981" }]}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    background
                    fill="#7c3aed"
                  />
                  <Tooltip formatter={(v) => `${v} vehicles`} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#10b981",
                }}
              >
                125
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            {...chartCardProps("area")}
            title={<Title level={4}>🌐 Traffic Overview</Title>}
          >
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="traffic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip formatter={(v) => `${v} visits`} />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#06b6d4"
                  fill="url(#traffic)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
