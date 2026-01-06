import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Flex,
  Form,
  Row,
  Table,
  Typography,
  type TableProps,
} from "antd";
import dayjs, { Dayjs } from "dayjs";
import "../style/Drivercall.css";
import Drivermodel from "../Components/DriverCall/Drivermodel";
import { ExportOutlined } from "@ant-design/icons";

interface DailyCallProps {
  data: {}[];
}

interface DataType {}

const Drivercall: React.FC<DailyCallProps> = ({ data }) => {
  const [searchText, setSearchText] = useState("");
  const today = dayjs();
  const tomorrow = today.add(1, "day");
  const [fromDate, setFromDate] = useState<Dayjs>(today);
  const [toDate, setToDate] = useState<Dayjs>(tomorrow);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const { Text } = Typography;
  const handleModalCancel = () => setIsModalOpen(false);

  const handleFromDateChange = (date: Dayjs | null) => {
    if (date) {
      setFromDate(date);
      if (toDate && toDate.isBefore(date)) {
        setToDate(date);
      }
    } else {
      setFromDate(today);
    }
  };

  // const handleToDateChange = (date: Dayjs | null) => {
  //   if (date && fromDate && date.isSameOrAfter(fromDate)) {
  //     setToDate(date);
  //   } else if (!date) {
  //     setToDate(today);
  //   }
  // };

  const handleModalFinish = (values: any) => {
    console.log("Form Submitted:", values);
    setIsModalOpen(false);
  };

  const transformedData: DataType[] = data.map((item, index) => ({}));

  const columns: TableProps<DataType>["columns"] = [
    { title: "Cab ID", dataIndex: "cabid", key: "cabid", align: "center" },
    {
      title: "Driver Name",
      dataIndex: "Drivername",
      key: "Drivername",
      align: "center",
    },
    { title: "Date", dataIndex: "Date", key: "Date", align: "center" },
    { title: "Reason", dataIndex: "Reason", key: "Reason", align: "center" },
    { title: "Remark", dataIndex: "Remark", key: "Remark", align: "center" },
    {
      title: "Updated By",
      dataIndex: "updatedby",
      key: "updatedby",
      align: "center",
    },
  ];

  const handleAddClick = () => setIsModalOpen(true);

  const handleExport = () => {
    console.log("Exporting data...");
  };

  return (
    <div style={{ background: "#f5f7fa", minHeight: "100vh" }}>
      <Row>
        <Col>
          <h1 style={{ marginBottom: "20px" }}>Driver Call</h1>
        </Col>
      </Row>
      <Flex
        style={{
          width: "70%",
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <Flex style={{ width: "50%", gap: "5%" }}>
          <Button
            type="primary"
            onClick={handleAddClick}
            style={{
              background: "rgba(0, 140, 255, 1)",
              border: "none",
              fontWeight: 600,
              padding: "8px 24px",
              borderRadius: 8,
            }}
          >
            Add Record
          </Button>

          <DatePicker
            value={fromDate}
            onChange={handleFromDateChange}
            format="YYYY-MM-DD"
            placeholder="From Date"
            style={{
              height: 40,
              borderRadius: 8,
              boxShadow:
                "inset 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
            }}
          />
          <DatePicker
            value={toDate}
            // onChange={handleToDateChange}
            format="YYYY-MM-DD"
            placeholder="To Date"
            disabledDate={(current) =>
              current && current < fromDate.startOf("day")
            }
            style={{
              height: 40,
              borderRadius: 8,
              boxShadow:
                "inset 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
            }}
          />
        </Flex>

        <Flex
          style={{
            width: "50%",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "20%",
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: "21px" }}>
            {" "}
            Total Call :{" "}
            <span style={{ fontWeight: 600, fontSize: "21px"}}>50</span>
          </Text>
          <Button
            type="primary"
            icon={<ExportOutlined />}
            onClick={handleExport}
            style={{ backgroundColor: "rgba(0, 140, 255, 1)" }}
          >
            
          </Button>
        </Flex>
      </Flex>

      <Table<DataType>
        columns={columns}
        dataSource={transformedData}
        pagination={{ pageSize: 6, showSizeChanger: true }}
        bordered
        rowKey="cabid"
        style={{
          borderRadius: 12,
          overflow: "hidden",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}
        rowClassName={(record, index) =>
          index % 2 === 0 ? "table-row-light" : "table-row-dark"
        }
        components={{
          header: {
            cell: ({ ...restProps }) => (
              <th
                {...restProps}
                style={{
                  background: "rgba(0, 140, 255, 1)",
                  color: "#fff",
                  fontWeight: 700,
                  textAlign: "center",
                  borderRight: "1px solid rgba(255, 255, 255, 0.15)",
                  userSelect: "none",
                }}
              >
                {}
              </th>
            ),
          },
          body: {
            cell: ({ ...restProps }) => (
              <td
                {...restProps}
                style={{
                  textAlign: "center",
                  fontSize: 14,
                  color: "#333",
                  padding: "12px 8px",
                }}
              >
                {}
              </td>
            ),
          },
        }}
      />
      <style>
        {`
          .table-row-light {
            background-color: #fafafa;
          }
          .table-row-dark {
            background-color: #ffffff;
          }
          .ant-table-wrapper {
            border-radius: 12px;
          }
          .ant-pagination-item-active {
            border-color: #4b6cb7 !important;
            background: #4b6cb7 !important;
            color: white !important;
          }
        `}
      </style>
      <Drivermodel
        isModalOpen={isModalOpen}
        handleModalCancel={handleModalCancel}
        onFinish={handleModalFinish}
      />
    </div>
  );
};

export default Drivercall;
