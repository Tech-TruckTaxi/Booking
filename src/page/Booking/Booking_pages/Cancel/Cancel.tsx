import {
  Button,
  Card,
  Col,
  Row,
  Space,
  Statistic,
  Table,
  Tooltip,
  Input,
  DatePicker,
} from "antd";
import type { TableColumnsType } from "antd";
import { EditOutlined, ExportOutlined } from "@ant-design/icons";
import "../../../../style/Cancel.css";
import dayjs from "dayjs";
import { useState } from "react";

const useStyle = () => ({
  styles: {
    todayBtn: "gradient-today",
    prevBtn: "gradient-prev",
    weekBtn: "gradient-week",
    monthBtn: "gradient-month",
  },
});

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  [key: string]: any;
}

const { RangePicker } = DatePicker;
const { Search } = Input;

const columns: TableColumnsType<DataType> = [
  {
    title: "Book ID",
    dataIndex: "BookId",
    key: "BookId",
    align: "center",
    width: 120,
    fixed: "left",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Name",
    dataIndex: "Name",
    key: "Name",
    align: "center",
    width: 120,
    fixed: "left",
  },
  {
    title: "Mobile",
    dataIndex: "Mobile",
    key: "Mobile",
    align: "center",
    width: 140,
    fixed: "left",
  },
  {
    title: "Date",
    dataIndex: "Date",
    key: "Date",
    align: "center",
    width: 120,
  },
  {
    title: "Time",
    dataIndex: "Time",
    key: "Time",
    align: "center",
    width: 120,
  },
  {
    title: "From Location",
    dataIndex: "From Location",
    key: "From Location",
    align: "center",
    width: 150,
  },
  {
    title: "To Location",
    dataIndex: "To Location",
    key: "To Location",
    align: "center",
    width: 150,
  },
  {
    title: "Reason",
    dataIndex: "Remarks",
    key: "Remarks",
    align: "center",
    width: 180,
  },
  {
    title: "Vehicle",
    dataIndex: "Vehicle",
    key: "Vehicle",
    align: "center",
    width: 120,
  },
  {
    title: "Fare Type",
    dataIndex: "Fare Type",
    key: "Fare Type",
    align: "center",
    width: 130,
  },
  {
    title: "Credit",
    dataIndex: "Credit",
    key: "Credit",
    align: "center",
    width: 130,
  },
  {
    title: "Goods",
    dataIndex: "Goods",
    key: "Goods",
    align: "center",
    width: 130,
  },
  {
    title: "Booked By",
    dataIndex: "Booked By",
    key: "Booked By",
    align: "center",
    width: 130,
  },
  {
    title: "Cab ID",
    dataIndex: "Cab ID",
    key: "Cab ID",
    align: "center",
    width: 130,
  },
  {
    title: "City",
    dataIndex: "City",
    key: "City",
    align: "center",
    width: 130,
  },
  {
    title: "Edit",
    key: "action",
    align: "center",
    width: 120,
    render: () => (
      <Space size="middle">
        <Tooltip title="Edit">
          <Button icon={<EditOutlined />} size="small"></Button>
        </Tooltip>
      </Space>
    ),
  },
];

const data: DataType[] = [
  {
    key: "1",
    BookId: "BK001",
    Name: "Ravi Kumar",
    Mobile: "9876543210",
    CabId: "CAB123",
    Distance: "10 km",
    Duration: "20 mins",
    Date: "25-06-2025",
    Time: "9:00 AM",
    "From Location": "Velachery",
    "To Location": "Adyar",
    Remarks: "Handle with care",
    Vehicle: "SUV",
    "Fare Type": "Prepaid",
    Credit: "No",
    Goods: "Electronics",
    OTP: "4455",
    "Booked By": "Ravi",
    "Cab ID": "VH001",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "2",
    BookId: "BK002",
    Name: "Priya Sharma",
    Mobile: "9123456789",
    CabId: "CAB456",
    Distance: "5 km",
    Duration: "10 mins",
    Date: "26-06-2025",
    Time: "11:00 AM",
    "From Location": "Guindy",
    "To Location": "Tambaram",
    Remarks: "Fragile",
    Vehicle: "Sedan",
    "Fare Type": "Postpaid",
    Credit: "Yes",
    Goods: "Glassware",
    OTP: "7788",
    "Booked By": "Priya",
    "Cab ID": "VH002",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "3",
    BookId: "BK003",
    Name: "Arjun Das",
    Mobile: "9988776655",
    CabId: "CAB789",
    Distance: "12 km",
    Duration: "25 mins",
    Date: "27-06-2025",
    Time: "2:00 PM",
    "From Location": "Anna Nagar",
    "To Location": "Kodambakkam",
    Remarks: "Urgent delivery",
    Vehicle: "Hatchback",
    "Fare Type": "Prepaid",
    Credit: "No",
    Goods: "Documents",
    OTP: "3344",
    "Booked By": "Arjun",
    "Cab ID": "VH003",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "4",
    BookId: "BK004",
    Name: "Sneha Iyer",
    Mobile: "9001122334",
    CabId: "CAB321",
    Distance: "7 km",
    Duration: "18 mins",
    Date: "27-06-2025",
    Time: "4:00 PM",
    "From Location": "Mylapore",
    "To Location": "Egmore",
    Remarks: "No special instruction",
    Vehicle: "Van",
    "Fare Type": "Postpaid",
    Credit: "Yes",
    Goods: "Furniture",
    OTP: "6677",
    "Booked By": "Sneha",
    "Cab ID": "VH004",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "5",
    BookId: "BK005",
    Name: "Karan Patel",
    Mobile: "8899776655",
    CabId: "CAB654",
    Distance: "8 km",
    Duration: "15 mins",
    Date: "28-06-2025",
    Time: "7:30 AM",
    "From Location": "T Nagar",
    "To Location": "Saidapet",
    Remarks: "Small package",
    Vehicle: "Mini Truck",
    "Fare Type": "Prepaid",
    Credit: "Yes",
    Goods: "Books",
    OTP: "1122",
    "Booked By": "Karan",
    "Cab ID": "VH005",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "6",
    BookId: "BK006",
    Name: "Meera Nair",
    Mobile: "7012345678",
    CabId: "CAB987",
    Distance: "6 km",
    Duration: "13 mins",
    Date: "28-06-2025",
    Time: "10:00 AM",
    "From Location": "Perungudi",
    "To Location": "Thiruvanmiyur",
    Remarks: "Return trip",
    Vehicle: "SUV",
    "Fare Type": "Postpaid",
    Credit: "No",
    Goods: "Samples",
    OTP: "2233",
    "Booked By": "Meera",
    "Cab ID": "VH006",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "7",
    BookId: "BK007",
    Name: "Vikram Joshi",
    Mobile: "9022334455",
    CabId: "CAB852",
    Distance: "15 km",
    Duration: "30 mins",
    Date: "29-06-2025",
    Time: "8:00 AM",
    "From Location": "Avadi",
    "To Location": "Ambattur",
    Remarks: "Bulk order",
    Vehicle: "Truck",
    "Fare Type": "Prepaid",
    Credit: "Yes",
    Goods: "Groceries",
    OTP: "5566",
    "Booked By": "Vikram",
    "Cab ID": "VH007",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "8",
    BookId: "BK008",
    Name: "Anjali Rao",
    Mobile: "9811223344",
    CabId: "CAB741",
    Distance: "4 km",
    Duration: "8 mins",
    Date: "29-06-2025",
    Time: "5:30 PM",
    "From Location": "Ashok Nagar",
    "To Location": "KK Nagar",
    Remarks: "Medical supplies",
    Vehicle: "Sedan",
    "Fare Type": "Postpaid",
    Credit: "No",
    Goods: "Medicines",
    OTP: "8899",
    "Booked By": "Anjali",
    "Cab ID": "VH008",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "9",
    BookId: "BK009",
    Name: "Ramesh Babu",
    Mobile: "9888991122",
    CabId: "CAB369",
    Distance: "9 km",
    Duration: "19 mins",
    Date: "30-06-2025",
    Time: "12:00 PM",
    "From Location": "Porur",
    "To Location": "Guindy",
    Remarks: "Courier pickup",
    Vehicle: "Hatchback",
    "Fare Type": "Prepaid",
    Credit: "Yes",
    Goods: "Courier",
    OTP: "9900",
    "Booked By": "Ramesh",
    "Cab ID": "VH009",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
  {
    key: "10",
    BookId: "BK010",
    Name: "Divya Menon",
    Mobile: "9933221100",
    CabId: "CAB159",
    Distance: "11 km",
    Duration: "22 mins",
    Date: "01-07-2025",
    Time: "3:15 PM",
    "From Location": "Nungambakkam",
    "To Location": "Chetpet",
    Remarks: "Event materials",
    Vehicle: "Mini Truck",
    "Fare Type": "Postpaid",
    Credit: "No",
    Goods: "Props",
    OTP: "1234",
    "Booked By": "Divya",
    "Cab ID": "VH010",
    City: "Chennai",
    name: "",
    age: 0,
    address: "",
  },
];

const tableComponents = {
  header: {
    cell: (props: any) => (
      <th
        {...props}
        style={{
          ...props.style,
          backgroundColor: "rgba(52, 152, 219, 0.75)",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "17px",
          color: "white",
        }}
      />
    ),
  },
  body: {
    cell: (props: any) => (
      <td
        {...props}
        style={{
          ...props.style,
          padding: "20px 16px",
          fontSize: "15px",
          minWidth: "150px",
        }}
      />
    ),
  },
};

const Cancel = () => {
  const { styles } = useStyle();
  const today = dayjs();
  const tomorrow = today.add(1, "day");
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(tomorrow);

  const handleFromDateChange = (date: dayjs.Dayjs | null) => {
    if (date) {
      setFromDate(date);
      if (toDate && toDate.isBefore(date)) {
        setToDate(date);
      }
    } else {
      setFromDate(today);
    }
  };

  // const handleToDateChange = (date: dayjs.Dayjs | null) => {
  //   if (date && fromDate && date.isSameOrAfter(fromDate)) {
  //     setToDate(date);
  //   } else if (!date) {
  //     setToDate(today);
  //   }
  // };

  const handleToday = () => {
    setFromDate(today);
    setToDate(today);
  };

  const handleYesterday = () => {
    const yesterday = dayjs().subtract(1, "day");
    setFromDate(yesterday);
    setToDate(yesterday);
  };

  const handleWeek = () => {
    const end = dayjs();
    const start = end.startOf("week");
    setFromDate(start);
    setToDate(end);
  };

  const handleMonth = () => {
    const end = dayjs();
    const start = end.startOf("month");
    setFromDate(start);
    setToDate(end);
  };

  return (
    <div
      style={{
        padding: 16,
        backgroundColor: "#fff",
        borderRadius: "10px",
        height: "auto",
      }}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col style={{ width: "100%" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <Space size={[40, 16]} wrap>
              <RangePicker
                className="custom-range-picker"
                format="DD-MM-YYYY"
                value={fromDate && toDate ? [fromDate, toDate] : null}
                onChange={(dates) => {
                  handleFromDateChange(dates?.[0] || null);
                  // handleToDateChange(dates?.[1] || null);
                }}
              />
              <Button className="gradient-btn2" onClick={handleToday}>
                Today
              </Button>
              <Button className="gradient-prev2" onClick={handleYesterday}>
                Prev
              </Button>
              <Button className="gradient-week2" onClick={handleWeek}>
                Week
              </Button>
              <Button className="gradient-month2" onClick={handleMonth}>
                Month
              </Button>
            </Space>
            <Space size="large" wrap>
              <Card
                bordered={false}
                style={{
                  padding: "0px",
                  boxShadow: "0 2px 10px 8px rgba(0,0,0,0.2)",
                  height: "50px",
                  width: "auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "bold" }}>
                  Trips <span>{7}</span>
                </span>
              </Card>
              <Search
                className="custom-search-input"
                placeholder="Search bookings..."
                enterButton
                style={{ width: 250, height: 40 }}
                size="large"
              />
              <Button className="custom-export-btn">
                <Tooltip title="Export">
                  {<ExportOutlined style={{ color: "black" }} />}
                </Tooltip>
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
      <Row style={{ width: "100%" }}>
        <Col
          style={{
            width: "20%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "0px 0px 20px 0px",
          }}
        >
          <button className="button-gradient1 btn-assign-orange1">
            Assign
          </button>
          <button className="button-gradient1 btn-book-blue1">Book Now</button>
        </Col>
      </Row>

      <Table<DataType>
        rowSelection={{ type: "radio" }}
        columns={columns}
        dataSource={data}
        scroll={{ x: 2500, y: 500 }}
        bordered
        rowKey="key"
        sticky
        className="custom-table"
        components={tableComponents}
        pagination={{
          pageSizeOptions: ["10", "15", "20"],
          showSizeChanger: true,
          defaultPageSize: 10,
        }}
      />
    </div>
  );
};

export default Cancel;
