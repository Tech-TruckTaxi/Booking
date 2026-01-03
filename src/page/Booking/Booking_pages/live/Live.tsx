import { Button, Card, Col, Row, Space, Statistic, Table, Tooltip, Input } from 'antd';
import type { TableColumnsType } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import "../../../../style/Live.css"

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  [key: string]: any;
}

const { Search } = Input;

const columns: TableColumnsType<DataType> = [
  {
    title: 'Book ID',
    dataIndex: 'BookId',
    key: 'BookId',
    align: 'center',
    width: 120,
    fixed: 'left',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Name',
    dataIndex: 'Name',
    key: 'Name',
    align: 'center',
    width: 120,
    fixed: 'left',
  },
  {
    title: 'Mobile',
    dataIndex: 'Mobile',
    key: 'Mobile',
    align: 'center',
    width: 140,
    fixed: 'left',
  },
  {
    title: 'CabId',
    dataIndex: 'CabId',
    key: 'CabId',
    align: 'center',
    width: 120,
  },
  {
    title: 'Date',
    dataIndex: 'Date',
    key: 'Date',
    align: 'center',
    width: 120,
  },
  {
    title: 'Time',
    dataIndex: 'Time',
    key: 'Time',
    align: 'center',
    width: 120,
  },
  {
    title: 'From Location',
    dataIndex: 'From Location',
    key: 'From Location',
    align: 'center',
    width: 150,
  },
  {
    title: 'To Location',
    dataIndex: 'To Location',
    key: 'To Location',
    align: 'center',
    width: 150,
  },
  {
    title: 'Remarks',
    dataIndex: 'Remarks',
    key: 'Remarks',
    align: 'center',
    width: 180,
  },
  {
    title: 'Vehicle',
    dataIndex: 'Vehicle',
    key: 'Vehicle',
    align: 'center',
    width: 120,
  },
  {
    title: 'Fare Type',
    dataIndex: 'Fare Type',
    key: 'Fare Type',
    align: 'center',
    width: 130,
  },
  {
    title: 'Credit',
    dataIndex: 'Credit',
    key: 'Credit',
    align: 'center',
    width: 130,
  },
  {
    title: 'Goods',
    dataIndex: 'Goods',
    key: 'Goods',
    align: 'center',
    width: 130,
  },
  {
    title: 'OTP',
    dataIndex: 'OTP',
    key: 'OTP',
    align: 'center',
    width: 130,
  },
  {
    title: 'Booked By',
    dataIndex: 'Booked By',
    key: 'Booked By',
    align: 'center',
    width: 130,
  },
  {
    title: 'Vehicle ID',
    dataIndex: 'Vehicle ID',
    key: 'Vehicle ID',
    align: 'center',
    width: 130,
  },
  {
    title: 'City',
    dataIndex: 'City',
    key: 'City',
    align: 'center',
    width: 130,
  },
  {
    title: 'Edit',
    key: 'action',
    align: 'center',
    width: 120,
    render: () => (
      <Space size="middle">
        <Tooltip title="Edit">
          <Button icon={<EditOutlined />} size="small">
          </Button>
        </Tooltip>
      </Space>
    ),
  },
];

const data: DataType[] = Array.from({ length: 25 }, (_, i) => ({
  key: i.toString(),
  name: `User ${i + 1}`,
  age: 25 + (i % 10),
  address: `Street ${i + 1}, City ${i % 5}`,
  BookId: `BK-${1000 + i}`,
  Name: `User ${i + 1}`,
  Mobile: `98765432${(10 + i) % 100}`,
  CabId: `CAB-${200 + i}`,
  Date: '2025-06-26',
  Time: `${9 + (i % 5)}:00 AM`,
  'From Location': `City A${i % 3}`,
  'To Location': `City B${(i + 1) % 3}`,
  Remarks: `Remark ${i + 1}`,
  Vehicle: `Truck ${i + 1}`,
  'Fare Type': i % 2 === 0 ? 'Fixed' : 'Metered',
  Credit: i % 3 === 0 ? 'Yes' : 'No',
  Goods: ['Furniture', 'Electronics', 'Food'][i % 3],
  OTP: `${100000 + i}`,
  'Booked By': `Agent ${i % 4}`,
  'Vehicle ID': `VH-${300 + i}`,
  City: ['Chennai', 'Delhi', 'Mumbai', 'Bangalore', 'Kolkata'][i % 5],
}));

// table component header , body

const tableComponents = {
  header: {
    cell: (props: any) => (
      <th
        {...props}
        style={{
          ...props.style,
          backgroundColor: 'rgba(52, 152, 219, 0.75)',
          textAlign: 'center',
          fontWeight: "bold",
          fontSize: "18px",
          color: "#fff"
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
          padding: '20px 16px',
          fontSize: '16px',
          minWidth: '150px',
        }}
      />
    ),
  },
};

const Live = () => {

  return (
    <div style={{ padding: 16, backgroundColor: '#fff', borderRadius: '10px', height: "auto" }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Space style={{ display: "flex", justifyContent: "space-evenly", gap: "50px" }}>
            <Button className="gradient-btn3 reassign-btn3">Reassign</Button>
            <Button className="gradient-btn3 complete-btn3">Complete</Button>

            <Button danger
              style={{
                width: "150px",
                height: "40px",
                fontSize: "17px",
                fontWeight: "bold",
                letterSpacing: "0.5px",
                boxShadow: '0 0 10px 2px rgba(241, 69, 69, 0.75)',
              }}
            >Cancel</Button>
          </Space>
        </Col>
        <Col>
          <Space size="large">
            <Card
              bordered={false}
              style={{
                padding: '0px',
                boxShadow: '0 2px 10px 8px rgba(0,0,0,0.2)',
                height: '50px',
                width: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: '20px', fontWeight: 'bold' }}>
                Trips <span>{7}</span>
              </span>
            </Card>
            <Search
              className="custom-search-live"
              placeholder="Search bookings..."
              enterButton
              style={{ width: 250 }}
            />
          </Space>
        </Col>
      </Row>
      <Table<DataType>
        rowSelection={{ type: 'radio' }}
        columns={columns}
        dataSource={data}
        scroll={{ x: 2500, y:550}}
        bordered
        rowKey="key"
        sticky
        className="custom-table"
        components={tableComponents}
        pagination={{
          pageSizeOptions: ['10', '15', '20'],
          showSizeChanger: true,
          defaultPageSize: 10,
        }}
      />

    </div>
  );
};

export default Live;
