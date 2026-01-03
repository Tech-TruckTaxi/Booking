import React, { useState } from "react";
import {
  Button,
  Space,
  Table,
  Input,
  Tooltip,
  Statistic,
  Card,
  Row,
  Col,
  Modal,
} from "antd";
import type { TableProps } from "antd";
import { RedoOutlined, EditOutlined } from "@ant-design/icons";
import type { SearchProps } from "antd/es/input";

import "../../../../style/New.css";

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  [key: string]: any;
}

const { Search } = Input;

const onSearch: SearchProps["onSearch"] = (value, _e, info) =>
  console.log(info?.source, value);

const columns: TableProps<DataType>["columns"] = [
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
    title: "Main",
    dataIndex: "Main",
    key: "Main",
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
    title: "Remarks",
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
    title: "Alternative",
    dataIndex: "Alternative",
    key: "Alternative",
    align: "center",
    width: 130,
  },
  {
    title: "Ref By",
    dataIndex: "Ref By",
    key: "Ref By",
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

const data: DataType[] = Array.from({ length: 25 }).map((_, i) => ({
  key: i.toString(),
  name: `User ${i + 1}`,
  age: 30 + (i % 10),
  BookId: `BK-${1000 + i}`,
  Main: "Main Info",
  Mobile: "9876543210",
  Date: "2025-06-25",
  Time: "10:00 AM",
  address: "123 Sample Street",
  "From Location": "City A",
  "To Location": "City B",
  Remarks: "No remarks",
  Vehicle: "Truck",
  "Fare Type": "Fixed",
  Goods: "Furniture",
  "Booked By": "John",
  Alternative: "Alt Contact",
  "Ref By": "Agent X",
  City: "Chennai",
}));

const components = {
  header: {
    cell: (props: any) => (
      <th
        {...props}
        style={{
          ...props.style,
          backgroundColor: 'rgba(52, 152, 219, 0.75)',
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "18px",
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
          fontSize: "16px",
          minWidth: "150px",
        }}
      />
    ),
  },
};

const New: React.FC = () => {
  const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);
  const [isAssignModalVisible, setIsAssignModalVisible] = useState(false);

  const showAssignModal = () => {
    setIsAssignModalVisible(true);
  };

  const handleAssignOk = () => {
    setIsAssignModalVisible(false);
  };

  const handleAssignCancel = () => {
    setIsAssignModalVisible(false);
  };

  const rowSelection = {
    type: "radio" as const,
    selectedRowKeys: selectedRowKey ? [selectedRowKey] : [],
    onChange: (selectedRowKeys: React.Key[]) => {
      setSelectedRowKey(selectedRowKeys[0]?.toString() || null);
    },
  };

  return (
    <div
      style={{
        padding: 14,
        backgroundColor: "#fff",
        height: "auto",
        borderRadius: "20px",
      }}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Space
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              gap: "50px",
            }}
          >
            <Button className="button-gradient btn-assign-orange">
              Assign
            </Button>
            <Button
              danger
              style={{
                width: "150px",
                height: "40px",
                fontSize: "17px",
                fontWeight: "bold",
                letterSpacing: "0.5px",
                boxShadow: "0 0 10px 2px rgba(241, 69, 69, 0.75)",
              }}
            >
              Cancel
            </Button>
            <Tooltip title="Refresh">
              <Button
                icon={<RedoOutlined />}
                style={{
                  width: "50px",
                  height: "40px",
                  color: "#fff",
                  backgroundColor: "rgba(52, 152, 219, 0.75)",
                  fontSize: "18px",
                }}
              />
            </Tooltip>
          </Space>
        </Col>
        <Col
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Space size="large">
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
              className="custom-search"
              placeholder="Search bookings..."
              onSearch={onSearch}
              enterButton
              style={{ width: 250 }}
            />
          </Space>
        </Col>
      </Row>

      <Table<DataType>
        rowSelection={rowSelection}
        columns={columns}
        dataSource={data}
        scroll={{ x: 2500, y: 550 }}
        bordered
        rowKey="key"
        components={components}
        pagination={{
          pageSizeOptions: ["10", "15", "20"],
          showSizeChanger: true,
          defaultPageSize: 10,
        }}
      />

      <Modal
        title="Assign Vehicle"
        open={isAssignModalVisible}
        onOk={handleAssignOk}
        onCancel={handleAssignCancel}
        okText="Assign"
        cancelText="Cancel"
        width={600}
        bodyStyle={{ height: 400 }}
      />
    </div>
  );
};

export default New;
