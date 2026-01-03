import { Button, Row, Col, Card } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import type { CSSProperties } from "react";

const tabOptions = [
  { key: "add", label: "Add", color: "rgb(3, 99, 99)" },
  { key: "new", label: "New", color: "rgb(255, 122, 5)" },
  { key: "live", label: "Live", color: "#3498db" },
  { key: "completed", label: "Completed", color: "#95a5a6" },
  { key: "enquiry", label: "Enquiry", color: "#9b59b6" },
  { key: "cancel", label: "Cancel", color: "#d00000" },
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
                    backgroundColor: tab.color,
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
