import React, { useState } from 'react';
import { Button, Col, DatePicker, Dropdown, Menu, Row, Space, Statistic, Table } from 'antd';
import type { TableProps } from 'antd';
import { ExportOutlined, SearchOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import type { GetProps } from 'antd';
import "../style/DriverAttendance.css";
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
dayjs.extend(isSameOrAfter);


type SearchProps = GetProps<typeof Input.Search>;

const { Search } = Input;

const onSearch: SearchProps['onSearch'] = (value, _e, info) => console.log(info?.source, value);


const useStyle = () => ({
    styles: {
        linearGradientButton: {
            background: 'linear-gradient(to right, #a5a58d,rgba(235, 235, 119, 0.8))',
            color: 'black',
            border: 'none',
        }
    },
});

interface DataType {
    key: string;
    CabID: string;
    Vehicle: string;
    DriverName: string;
    Mobile: string;
    Date: string;
    Time: string;
    Location: string;
    Status: string;
    AppStatus: string;
    VehicleId: string;
    Login: string;
    Logout: string;
}



const { RangePicker } = DatePicker;

const columns: TableProps<DataType>['columns'] = [
    { title: 'CabID', dataIndex: 'CabID', key: 'CabID', align: 'center' },
    { title: 'Vehicle', dataIndex: 'Vehicle', key: 'Vehicle', align: 'center' },
    { title: 'Driver Name', dataIndex: 'DriverName', key: 'DriverName', align: 'center' },
    { title: 'Mobile', dataIndex: 'Mobile', key: 'Mobile', align: 'center' },
    { title: 'Date', dataIndex: 'Date', key: 'Date', align: 'center' },
    { title: 'Time', dataIndex: 'Time', key: 'Time', align: 'center' },
    { title: 'Location', dataIndex: 'Location', key: 'Location', align: 'center' },
    { title: 'Status', dataIndex: 'Status', key: 'Status', align: 'center' },
    { title: 'App Status', dataIndex: 'AppStatus', key: 'AppStatus', align: 'center' },
    { title: 'Vehicle Id', dataIndex: 'VehicleId', key: 'VehicleId', align: 'center' },
    { title: 'Login', dataIndex: 'Login', key: 'Login', align: 'center' },
    { title: 'Logout', dataIndex: 'Logout', key: 'Logout', align: 'center' },
];


const data: DataType[] = [
    {
        key: '1',
        CabID: 'CAB101',
        Vehicle: 'Toyota Prius',
        DriverName: 'John Doe',
        Mobile: '123-456-7890',
        Date: '26-04-2025',
        Time: '09:00 AM',
        Location: 'Downtown',
        Status: 'Active',
        AppStatus: 'Online',
        VehicleId: 'VH-001',
        Login: '08:45 AM',
        Logout: '06:00 PM',
    },
    {
        key: '2',
        CabID: 'CAB102',
        Vehicle: 'Honda Civic',
        DriverName: 'Jane Smith',
        Mobile: '987-654-3210',
        Date: '26-04-2025',
        Time: '10:15 AM',
        Location: 'Airport',
        Status: 'Inactive',
        AppStatus: 'Offline',
        VehicleId: 'VH-002',
        Login: '09:00 AM',
        Logout: '05:00 PM',
    },
    {
        key: '3',
        CabID: 'CAB103',
        Vehicle: 'Honda city',
        DriverName: 'Emma',
        Mobile: '987-654-3210',
        Date: '26-04-2025',
        Time: '10:15 AM',
        Location: 'Airport',
        Status: 'Inactive',
        AppStatus: 'Offline',
        VehicleId: 'VH-002',
        Login: '09:00 AM',
        Logout: '05:00 PM',
    }, {
        key: '4',
        CabID: 'CAB104',
        Vehicle: 'BMW M5',
        DriverName: 'Jannu',
        Mobile: '987-654-3210',
        Date: '26-04-2025',
        Time: '10:15 AM',
        Location: 'Airport',
        Status: 'Inactive',
        AppStatus: 'Offline',
        VehicleId: 'VH-002',
        Login: '09:00 AM',
        Logout: '05:00 PM',
    },
];

const attendManagerMenu = (
    <Menu>
        <Menu.Item key="revert-login" disabled>
            Revert Login
        </Menu.Item>
        <Menu.Item key="revert-logout" disabled>
            Revert Logout
        </Menu.Item>
        <Menu.Item key="available" disabled>
            Available
        </Menu.Item>
    </Menu>
);


const DriverAttendance: React.FC = () => {
    const [searchText, setSearchText] = useState('');
    const { styles } = useStyle();

    const handleExport = () => {
        console.log("Exporting data...");
    };

    return (
        <div>
            <Row>
                <Col>
                    <h1 id="title">Driver Attendance</h1>
                </Col>
            </Row>

            <Row>
                {/* <Col flex="auto" style={{ display: "flex", flexDirection: "column" }} >
                    <Button style={{ backgroundColor: '#3f51b5', color: '#fff', width: '200px', marginBottom: 8, fontWeight: 'bold' }}>Login Vehicle</Button>
                    <Button style={{ backgroundColor: '#7986cb', color: '#fff', width: '200px', fontWeight: 'bold' }}>
                        Logins {data.length}
                    </Button>
                </Col> */}

            </Row>

            <Row
                style={{
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Col
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '95%',
                    }}
                >
                    <div id='buttons'>
                        <Row gutter={16} wrap>
                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#4caf50', color: '#fff', width: '80%', marginBottom: 8, fontWeight: 'bold' }}>Approve</Button>
                            </Col>

                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#c62828', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Logout</Button>
                                <Button style={{ backgroundColor: '#ef9a9a', color: '#fff', width: '60%', fontWeight: 'bold' }}>Logouts {data.length}</Button>
                            </Col>

                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#ffb300', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Leave</Button>
                                <Button style={{ backgroundColor: '#ffe082', color: '#fff', width: '60%', fontWeight: 'bold' }}>Leaves 10</Button>
                            </Col>


                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#9c27b0', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Inactive</Button>
                                <Button style={{ backgroundColor: '#ce93d8', color: '#fff', width: '60%', fontWeight: 'bold' }}>Inactive 3</Button>
                            </Col>

                            {/* <Col flex="auto">
                                <Button style={{ backgroundColor: '#2196f3', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Available</Button>
                                <Button style={{ backgroundColor: '#90caf9', color: '#fff', width: '60%', fontWeight: 'bold' }}>Available 3</Button>
                            </Col>

                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#009688', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>OnTrip</Button>
                                <Button style={{ backgroundColor: '#80cbc4', color: '#fff', width: '60%', fontWeight: 'bold' }}>OnTrip 3</Button>
                            </Col>

                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#ff5722', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Permission</Button>
                                <Button style={{ backgroundColor: '#ffab91', color: '#fff', width: '60%', fontWeight: 'bold' }}>Permission 3</Button>
                            </Col>

                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#607d8b', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Hold</Button>
                                <Button style={{ backgroundColor: '#b0bec5', color: '#fff', width: '60%', fontWeight: 'bold' }}>Hold 3</Button>
                            </Col> */}


                            <Col flex="auto">
                                <Button style={{ backgroundColor: '#2196f3', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Attend Manager</Button>
                                <Dropdown overlay={attendManagerMenu} trigger={['click']}>
                                    <Button style={{ backgroundColor: '#64b5f6', color: '#fff', width: '60%', fontWeight: 'bold' }}>
                                        Options ▼
                                    </Button>
                                </Dropdown>
                            </Col>

                            {/* <Col flex="auto">
                                <Button style={{ backgroundColor: '#607d8b', color: '#fff', width: '60%', marginBottom: 8, fontWeight: 'bold' }}>Total Attendance</Button>
                                <Button style={{ backgroundColor: '#90a4ae', color: '#fff', width: '60%', fontWeight: 'bold' }}>
                                    Total Attendance {data.length}
                                </Button>
                            </Col> */}
                        </Row>

                        <Row>
                            <Col flex="none" style={{ marginTop: "-20px" }}>
                                <h3>Login Vehicle {data.length}</h3>
                                <Search
                                    placeholder="input search text"
                                    onSearch={onSearch}
                                    enterButton={
                                        <Button style={{ backgroundColor: '#a5a58d', color: 'black', fontWeight: 'bold' }}>
                                            <SearchOutlined />
                                        </Button>
                                    }
                                />
                            </Col>

                            <Col flex="none" style={{ marginTop: "-20px" }}>
                                <h3>Total Vehicle {data.length}</h3>
                                <Button
                                    icon={<ExportOutlined />}
                                    onClick={handleExport}
                                    style={{ backgroundColor: '#f4a261', color: 'black', marginLeft: 8, fontWeight: 'bold' }}
                                >
                                    Export
                                </Button>
                            </Col>
                        </Row>
                    </div>
                </Col>
            </Row>


            <Table<DataType>
                rowKey="key"
                columns={columns}
                dataSource={data}
                scroll={{ x: 'max-content' }}
                locale={{ emptyText: 'No vehicle data available.' }}
                style={{
                    marginTop: 100,
                    width: '95%',
                    border: '3px solid #c2c5aa',
                    borderRadius: '10px',
                }}
                rowClassName={(_, index) => (index % 2 !== 0 ? 'odd-row' : '')}
                components={{
                    header: {
                        cell: (props: any) => (
                            <th
                                {...props}
                                style={{
                                    backgroundColor: '#c2c5aa',
                                    color: "#fff",
                                    fontSize: "18px",
                                    fontWeight: "bold",
                                    textAlign: 'center',
                                }}
                            />
                        ),
                    },
                }}
            />

        </div>
    );
};

export default DriverAttendance;
