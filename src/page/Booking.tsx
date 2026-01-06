import { Button, Row, Col, Card } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import type { CSSProperties } from "react";
const GRADIENT =
  "linear-gradient(to right, #89439a 0%, #d38ae7ff 100%)";
const tabOptions = [
  { key: "add", label: "Add", color: "#89439a", },
  { key: "new", label: "New", color: "#8a5d96ff" },
  { key: "live", label: "Live", color: "#84648bff" },
  { key: "completed", label: "Completed", color: "#82618aff" },
  { key: "enquiry", label: "Enquiry", color: "#9977a1ff" },
  { key: "cancel", label: "Cancel", color: "#967d9cff" },
];

const highlightColor = "#ced4da";

const BookingTabs: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentTab = location.pathname.split("/").pop();

  return (
    <div style={{ height: "100vh" }}>
      <Row gutter={[16, 0]} wrap>
        {tabOptions.map((tab) => {
          const isActive = currentTab === tab.key;
          return (
            <Col key={tab.key}>
              <div
                style={{
                  backgroundColor: isActive ? highlightColor : "transparent",
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                  padding: isActive ? 2 : 0,
                  marginBottom: isActive ? -1 : 0,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <Button
                  type="default"
                  onClick={() => navigate(`/booking/${tab.key}`)}
                  style={{
                    ...buttonStyle,
                    // backgroundColor: tab.color,
                    background: GRADIENT,
                    color: "#fff",
                    border: "none",
                    margin: "10px",
                    textAlign: "center",
                    borderBottomLeftRadius: isActive ? 0 : 6,
                    borderBottomRightRadius: isActive ? 0 : 6,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "150px",
                    fontSize: "18px",
                  }}
                >
                  {tab.label}
                </Button>
              </div>
            </Col>
          );
        })}
      </Row>

      <Card
        style={{
          borderTop: `4px solid ${highlightColor}`,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          borderRadius: "0 0 8px 8px",
          marginTop: 0,
          backgroundColor: highlightColor,
          color: "#000",
          position: "relative",
          zIndex: 0,
          height: "auto",
        }}
      >
        <Outlet />
      </Card>
    </div>
  );
};

const buttonStyle: CSSProperties = {
  fontWeight: 500,
  minWidth: 110,
  height: 40,
  borderRadius: 6,
  transition: "all 0.3s",
};

export default BookingTabs;
