import { PlusOutlined } from '@ant-design/icons';
import {
    Button,
    Col,
    DatePicker,
    Form,
    Input,
    Modal,
    Row,
    Select,
    Space,
    Table,
    type TableColumnsType,
    type TableProps,
} from 'antd';
import { Card } from 'antd';

import dayjs from 'dayjs';
import React, { useState } from 'react';
import '../style/Attachment.css';

interface DataType {
    key: React.Key;
    id: string;
    date: string;
    name: string;
    area: string;
    address: string;
    enquiryType: string;
    regNo: string;
    model: string;
    remarks: string;
    attendBy: string;
}

const inputStyle = {
    width: '70%',
    height: '45px',
    marginLeft: '50px',
};

const { Option } = Select;
const { RangePicker } = DatePicker;
const { Search } = Input;

const columns: TableColumnsType<DataType> = [
    { title: 'Id', dataIndex: 'id', align: 'center' },
    { title: 'Date', dataIndex: 'date', align: 'center' },
    { title: 'Name', dataIndex: 'name', align: 'center' },
    { title: 'Area', dataIndex: 'area', align: 'center' },
    { title: 'Address', dataIndex: 'address', align: 'center' },
    { title: 'Enquiry Type', dataIndex: 'enquiryType', align: 'center' },
    { title: 'Reg No', dataIndex: 'regNo', align: 'center' },
    { title: 'Model', dataIndex: 'model', align: 'center' },
    { title: 'Remarks', dataIndex: 'remarks', align: 'center' },
    { title: 'Attend By', dataIndex: 'attendBy', align: 'center' },
];

const data: DataType[] = [
    {
        key: '1',
        id: 'ENQ001',
        date: '2025-07-01',
        name: 'John Brown',
        area: 'Downtown',
        address: 'New York No. 1 Lake Park',
        enquiryType: 'Service',
        regNo: 'NY-1234',
        model: 'Toyota Innova',
        remarks: 'Engine check',
        attendBy: 'Mike',
    },
    {
        key: '2',
        id: 'ENQ002',
        date: '2025-07-02',
        name: 'Emily Davis',
        area: 'Uptown',
        address: 'London No. 2 River Street',
        enquiryType: 'Sales',
        regNo: 'LD-5678',
        model: 'Hyundai i10',
        remarks: 'New enquiry',
        attendBy: 'Sarah',
    },
    {
        key: '3',
        id: 'ENQ003',
        date: '2025-07-03',
        name: 'David Lee',
        area: 'Midtown',
        address: 'Tokyo No. 3 Hilltop',
        enquiryType: 'Test Drive',
        regNo: 'TK-9987',
        model: 'Honda City',
        remarks: 'Scheduled',
        attendBy: 'Chris',
    },
    {
        key: '4',
        id: 'ENQ004',
        date: '2025-07-04',
        name: 'Sophia Wilson',
        area: 'East Side',
        address: 'Paris No. 4 Boulevard',
        enquiryType: 'Finance',
        regNo: 'PR-3344',
        model: 'Kia Sonet',
        remarks: 'Loan required',
        attendBy: 'Anna',
    },
    {
        key: '5',
        id: 'ENQ005',
        date: '2025-07-05',
        name: 'Michael Chen',
        area: 'West End',
        address: 'Berlin No. 5 Central',
        enquiryType: 'Accessories',
        regNo: 'BL-5566',
        model: 'Maruti Swift',
        remarks: 'Seat covers',
        attendBy: 'Evan',
    },
    {
        key: '6',
        id: 'ENQ006',
        date: '2025-07-06',
        name: 'Emma Clark',
        area: 'Harbor',
        address: 'Dubai No. 6 Marina',
        enquiryType: 'Service',
        regNo: 'DB-7777',
        model: 'Tata Nexon',
        remarks: 'Oil change',
        attendBy: 'Lily',
    },
    {
        key: '7',
        id: 'ENQ007',
        date: '2025-07-07',
        name: 'Daniel Wright',
        area: 'Beachside',
        address: 'Mumbai No. 7 Seaside',
        enquiryType: 'Sales',
        regNo: 'MB-1122',
        model: 'MG Hector',
        remarks: 'Compare features',
        attendBy: 'Raj',
    },
    {
        key: '8',
        id: 'ENQ008',
        date: '2025-07-08',
        name: 'Olivia Harris',
        area: 'Hilltop',
        address: 'Chennai No. 8 Hills',
        enquiryType: 'Insurance',
        regNo: 'CH-8899',
        model: 'Ford EcoSport',
        remarks: 'Policy renewal',
        attendBy: 'Sam',
    },
    {
        key: '9',
        id: 'ENQ009',
        date: '2025-07-09',
        name: 'William Scott',
        area: 'Suburb',
        address: 'Sydney No. 9 Bay Street',
        enquiryType: 'Test Drive',
        regNo: 'SY-4444',
        model: 'Renault Kiger',
        remarks: 'Evening slot',
        attendBy: 'Nina',
    },
    {
        key: '10',
        id: 'ENQ010',
        date: '2025-07-10',
        name: 'Ava Martin',
        area: 'City Center',
        address: 'Delhi No. 10 Crossway',
        enquiryType: 'Accessories',
        regNo: 'DL-1234',
        model: 'Volkswagen Polo',
        remarks: 'Alloy wheels',
        attendBy: 'Diana',
    },
];

const components = {
    header: {
        cell: (props: any) => (
            <th
                {...props}
                style={{
                    ...props.style,
                    backgroundColor: ' #a9845a',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    textAlign: 'center',
                    padding: '16px',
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
                    textAlign: 'center',
                    padding: '20px 16px',
                    fontSize: '16px',
                    height: '60px',
                    verticalAlign: 'middle',
                }}
            />
        ),
    },
};

const Attachment = () => {
    const today = dayjs();
    const tomorrow = today.add(1, 'day');
    const [fromDate, setFromDate] = useState(today);
    const [toDate, setToDate] = useState(tomorrow);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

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
    //     if (date && fromDate && date.isSameOrAfter(fromDate)) {
    //         setToDate(date);
    //     } else if (!date) {
    //         setToDate(today);
    //     }
    // };

    const handleToday = () => {
        setFromDate(today);
        setToDate(today);
    };

    const handleYesterday = () => {
        const yesterday = dayjs().subtract(1, 'day');
        setFromDate(yesterday);
        setToDate(yesterday);
    };

    const handleWeek = () => {
        const end = dayjs();
        const start = end.startOf('week');
        setFromDate(start);
        setToDate(end);
    };

    const handleMonth = () => {
        const end = dayjs();
        const start = end.startOf('month');
        setFromDate(start);
        setToDate(end);
    };

    const rowSelection: TableProps<DataType>['rowSelection'] = {
        type: 'radio',
        onChange: (selectedRowKeys, selectedRows) => {
            console.log('Selected Row Keys:', selectedRowKeys, 'Selected Rows:', selectedRows);
        },
    };

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleSubmit = (values: any) => {
        console.log('Submitted values:', values);
        form.resetFields();
        handleCancel();
    };

    return (
        <>
            <Row>
                <Col>
                    <h1 style={{ textAlign: 'center', fontWeight: 'bold' }}>Attachment Enquiry</h1>
                </Col>
            </Row>

            <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
                <Col style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 , overflowY: "auto"}}>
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

                            <Button className="gradient-btn4" onClick={handleToday}>Today</Button>
                            <Button className="gradient-prev4" onClick={handleYesterday}>Prev</Button>
                            <Button className="gradient-week4" onClick={handleWeek}>Week</Button>
                            <Button className="gradient-month4" onClick={handleMonth}>Month</Button>
                        </Space>
                        <Space size="large" wrap>
                            <Search
                                className="custom-search-input"
                                placeholder="Search bookings..."
                                enterButton
                                style={{ width: 250, height: 40 }} 
                                size="large"
                            />

                            <Card
                                bordered={false}
                                style={{
                                    padding: '0px',
                                    boxShadow: '0 2px 10px 8px rgba(0,0,0,0.2)',
                                    height: '80px',
                                    width: 'auto',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <h3>Total Enquiry</h3>
                                <h3 style={{ textAlign: "center" }}>{2000}</h3>
                            </Card>
                        </Space>
                    </div>
                </Col>
            </Row>

            <Row style={{ margin: '16px 0' }}>
                <Col>
                    <Button icon={<PlusOutlined />} className="Attach_Add_but" onClick={showModal}>
                        Add
                    </Button>
                </Col>
            </Row>

            <Table<DataType>
                rowSelection={rowSelection}
                columns={columns}
                dataSource={data}
                scroll={{ x: 'max-content' }}
                pagination={{ pageSize: 10 }}
                components={components}
                bordered
            />

            <Modal
                title={null}
                open={isModalOpen}
                onCancel={handleCancel}
                footer={null}
                closable={false}
                centered
                width={600}
                bodyStyle={{ padding: 0, borderRadius: 12, overflow: 'hidden' }}
                style={{
                    border: '5px solid #664f35',
                    borderRadius: 12,
                }}
            >
                <div style={{ background: 'linear-gradient(135deg, #a9845a, #664f35)', padding: '20px', color: 'white' }}>
                    <h2 style={{ margin: 0, textAlign: 'center' }}>Add Attachment Enquiry</h2>
                </div>

                <div style={{ padding: '30px 40px' }}>
                    <Form
                        form={form}
                        layout="horizontal"
                        onFinish={handleSubmit}
                        labelCol={{ span: 6 }}
                        wrapperCol={{ span: 18 }}
                        labelAlign="left"
                        colon={false}
                        requiredMark={false}
                        style={{ padding: '24px 16px' }}
                    >

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Name</span>}
                            name="name"
                            rules={[{ required: true }]}
                            style={{ marginBottom: 20 }}
                        >
                            <Input placeholder="Enter name" style={inputStyle} />
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Area</span>}
                            name="area"
                            rules={[{ required: true }]}
                            style={{ marginBottom: 20 }}
                        >
                            <Input placeholder="Enter area" style={inputStyle} />
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Address</span>}
                            name="address"
                            style={{ marginBottom: 20 }}
                        >
                            <Input.TextArea placeholder="Enter address" autoSize={{ minRows: 2, maxRows: 4 }} style={{ width: '70%', marginLeft: '50px' }} />
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Enquiry Type</span>}
                            name="enquiryType"
                            rules={[{ required: true }]}
                            style={{ marginBottom: 20 }}
                        >
                            <Select placeholder="Select enquiry type" style={inputStyle}>
                                <Option value="Sales">Mini Truck</Option>
                                <Option value="Service">Pick Up</Option>
                                <Option value="Finance">Max Truck</Option>
                                <Option value="Insurance">LCV</Option>
                                <Option value="Two">Two Wheeler</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Reg No</span>}
                            name="regNo"
                            style={{ marginBottom: 20 }}
                        >
                            <Input placeholder="Enter Reg No" style={inputStyle} />
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Model</span>}
                            name="model"
                            style={{ marginBottom: 20 }}
                        >
                            <Input placeholder="Enter model" style={inputStyle} />
                        </Form.Item>

                        <Form.Item
                            label={<span style={{ fontSize: 18, fontWeight: 'bold' }}>Remarks</span>}
                            name="remarks"
                            style={{ marginBottom: 20 }}
                        >
                            <Input.TextArea rows={3} placeholder="Any remarks..." style={{ width: '70%', marginLeft: '50px', }} />
                        </Form.Item>

                        <Form.Item wrapperCol={{ offset: 6, span: 18 }} style={{ textAlign: 'center', marginTop: 32 }}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                style={{
                                    background: 'linear-gradient(135deg, #a9845a, #664f35)',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    height: '45px',
                                    width: '140px',
                                    borderRadius: '6px',
                                }}
                            >
                                Submit
                            </Button>
                        </Form.Item>
                    </Form>

                </div>
            </Modal>
        </>
    );
};

export default Attachment;