import React, { useState, type CSSProperties } from 'react';
import { Form, Input, Select, Button, Card, Row, Col, Table, Modal, DatePicker, TimePicker, InputNumber, Checkbox, Space } from 'antd';
import styled from 'styled-components';
import { CarOutlined } from '@ant-design/icons';
import "../../../../style/AddBooking.css"

const { Option } = Select;

const ResponsiveDiv = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: auto;
  padding: 10px;
  box-sizing: border-box;
`;

const inputStyle = {
  height: "50px",
  fontSize: "16px",
  borderRadius: "8px",
  borderColor: "#d9d9d9",
  transition: "border-color 0.3s ease",
};

const selectStyle = {
  width: "100%",
  height: "50px",
  fontSize: "18px",
  borderRadius: "8px",
};

const FormContainer = styled(Form)`
  display: flex;
  flex-direction: column;
  height: auto;
  width: 55%;
`;

const FareEstimateContainer = styled.div`
  width: 20%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 75%;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;


const Header = styled.div`
  background-color: rgb(137, 67, 154);
  color: #fff;
  padding: 12px 16px;
  font-weight: bold;
  text-align: center;
  border-radius: 8px 8px 0 0;
`;


const Content = styled.div`
  padding: 16px;
  flex: 1;
  text-align: center;
`;

const Footer = styled.div`
  background-color: rgb(137, 67, 154);
  color: #fff;
  text-align: center;
  padding: 12px 16px;
  font-weight: bold;
  margin-top: 23px;
   border-radius: 0 0 8px 8px;
`;

const BookingHistoryContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  height: auto;
  width: auto;
`;

const StyledCard = styled(Card)`
  display: flex;
  flex-direction: column;
  background: linear-gradient(145deg, #f7f7f7, #e2e2e2);
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  height:auto;
`;

const StyledTable = styled(Table)`

  .ant-table-thead > tr > th {
    background-color: rgb(137, 67, 154) !important;
    color: #fff;
    font-weight: bold;
    text-align: center;
    font-size: 14px;
  }

  .ant-table-cell {
    text-align: center;
  }

  .ant-table-tbody > tr:hover {
    background-color: #f0efeb;
  }
`;


const MoreButton = styled(Button)`
  margin-top: 12px;
  transition: all 0.3s;
  border-radius: 8px;

  &:hover {
    color: #fff;
    background-color: #588157;
    border-color: #588157;
  }
`;

const cardHeaderStyle: CSSProperties = {
  fontSize: '22px',
  fontWeight: 'bold',
  color: '#344e41',
  textAlign: 'center'
};

const headerCellStyle: CSSProperties = {
  backgroundColor: '#a3b18a',
  color: '#fff',
  fontWeight: 'bold',
  textAlign: 'center'
};

const bookingHistoryData = [
  { key: 1, date: '23-06-2025', bookingId: 'BKG001', cabid: 'CAB101' },
  { key: 2, date: '22-06-2025', bookingId: 'BKG002', cabid: 'CAB102' },
  { key: 3, date: '21-06-2025', bookingId: 'BKG003', cabid: 'CAB103' },
  { key: 4, date: '20-06-2025', bookingId: 'BKG004', cabid: 'CAB104' },
  { key: 5, date: '19-06-2025', bookingId: 'BKG005', cabid: 'CAB105' },
];

const availableCardsData = [
  { key: 1, cabId: 'CAB001', Vehicle: 'Sedan - Swift Dzire', Location: '2.5 km away' },
  { key: 2, cabId: 'CAB002', Vehicle: 'SUV - Ertiga', Location: '3.1 km away' },
  { key: 3, cabId: 'CAB003', Vehicle: 'Hatchback - Alto', Location: '1.8 km away' },
  { key: 4, cabId: 'CAB004', Vehicle: 'Sedan - Xcent', Location: '4.0 km away' },
  { key: 5, cabId: 'CAB005', Vehicle: 'SUV - Scorpio', Location: '5.2 km away' },
];



const bookingColumns = [
  { title: 'Date', dataIndex: 'date', key: 'date' },
  { title: 'Booking ID', dataIndex: 'bookingId', key: 'bookingId' },
  { title: 'Cab ID', dataIndex: 'cabid', key: 'cabid' },

];

const availableColumns = [
  { title: 'Cab ID', dataIndex: 'cabId', key: 'cabId' },
  { title: 'Vehicle', dataIndex: 'Vehicle', key: 'Vehicle' },
  { title: 'Location', dataIndex: 'Location', key: 'Location' },
];

const RefactoredBookingForm: React.FC = () => {
  const [form] = Form.useForm();
  const [showFullDiv, setShowFullDiv] = useState(false);
  const [showInput, setShowInput] = useState(false);

  const onFinish = (values: any) => {
    console.log("Form Values:", values);
  };

  const handleSelectChange = (value: string) => {
    setShowInput(!!value);
  };

  const CheckboxGroup = Checkbox.Group;

  const options = ['CV', 'Prepaid', 'Toll Gate', 'Intra'];

  return (
    <ResponsiveDiv>
      
      <FormContainer form={form} layout="vertical" onFinish={onFinish}>

        <Card
          style={{
            backgroundColor: 'rgb(137, 67, 154)',
            borderRadius: "16px",
            padding: "5px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            height: "auto"
          }}
        >
          <div style={{ fontSize: "26px", width: "auto", fontWeight: 600, color: "#fff", marginBottom: "24px", textAlign: "center", marginTop: "-30px" }}>
            <h3>Add Booking</h3>
          </div>

          <Row gutter={[16, 4]}>
            <Col span={12}>
              <Form.Item name="place" rules={[{ required: true, message: "Please select a place!" }]}>
                <Select placeholder="Select a Place" style={selectStyle}>
                  <Option value="Place1">Place 1</Option>
                  <Option value="Place2">Place 2</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="MobileNumber"
                rules={[
                  { required: true, message: "Please input a mobile number!" },
                  { pattern: /^[0-9]{10}$/, message: "Enter a valid 10-digit number!" },
                ]}
              >
                <Input
                  placeholder="Mobile Number"
                  maxLength={10}
                  style={inputStyle}
                  onKeyPress={(e) => {
                    if (!/[0-9]/.test(e.key)) e.preventDefault();
                  }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="CustomerName" rules={[{ required: true, message: "Enter customer name!" }]}>
                <Input placeholder="Customer Name" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="CustomerId" rules={[{ required: true, message: "Enter customer ID!" }]}>
                <Input placeholder="Customer ID" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="fromLocation" rules={[{ required: true, message: "Enter from location!" }]}>
                <Input placeholder="From Location" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="toLocation" rules={[{ required: true, message: "Enter to location!" }]}>
                <Input placeholder="To Location" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="datePicker" rules={[{ required: true, message: "Select a date!" }]}>
                <DatePicker placeholder="Select Date" style={selectStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="timePicker" rules={[{ required: true, message: "Select a time!" }]}>
                <TimePicker placeholder="Select Time" format="HH:mm" style={selectStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="googleType" rules={[{ required: true, message: "Select Google type!" }]}>
                <Select placeholder="Select Google Type" style={selectStyle}>
                  <Option value="Type1">Type 1</Option>
                  <Option value="Type2">Type 2</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="vehicle" rules={[{ required: true, message: "Select a vehicle!" }]}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Select placeholder="Select Vehicle" style={selectStyle} />
                  <Select style={{ width: 60 }}>
                    <Option value="1">1</Option>
                    <Option value="2">2</Option>
                  </Select>
                </div>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="vehicleFare" rules={[{ required: true, message: "Select fare!" }]}>
                <Select placeholder="Select Fare Type" onChange={handleSelectChange} allowClear style={selectStyle}>
                  <Option value="fare1">Fare 1</Option>
                  <Option value="fare2">Fare 2</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              {showInput && (
                <Form.Item name="fareDetails" rules={[{ required: true, message: "Enter fare details!" }]}>
                  <Input placeholder="Fare Details" style={inputStyle} />
                </Form.Item>
              )}
            </Col>

            <Col span={12}>
              <Form.Item name="alternateNumber">
                <InputNumber
                  placeholder="Alternate Number"
                  controls={false}
                  style={{ ...inputStyle, width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="referedBy" rules={[{ required: true, message: "Enter reference!" }]}>
                <Input placeholder="Referred By" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="company">
                <Input placeholder="Company Name" style={inputStyle} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="remarks">
                <Input placeholder="Remarks" style={inputStyle} />
              </Form.Item>
            </Col>

            <div className='bottom' >
              <Col span={24}>
                <Form.Item name="features">
                  <CheckboxGroup
                    className="black-checkbox-group"
                    options={options}
                    style={{
                      fontWeight: "bold",
                      color: "black",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={24} style={{ textAlign: "center", marginTop: "20px" }}>
                <Space>
                  <Button
                    type="primary"
                    htmlType="submit"
                    id='book_now'
                  >
                    Book Now
                  </Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    id='enquiry'
                  >
                    Enquiry
                  </Button>
                </Space>
              </Col>
            </div>
          </Row>
        </Card>
      </FormContainer>

      <FareEstimateContainer>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ height: 'auto', display: 'flex', flexDirection: 'column' }}
        >
          <Header>
            <h2>Fare Estimation</h2>
          </Header>

          <Content style={{ padding: '24px 30px' }}>
            <h2 style={{ marginBottom: '20px', color: '#89339C' }}>Meter Fare</h2>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                rowGap: '16px',
                fontSize: '16px',
                color: '#333',
                lineHeight: 1.6,
                gap: "26px",
                textAlign: "left"
              }}
            >
              {[
                ['Base Fare:', '₹100'],
                ['Base KM:', '20km'],
                ['Base Min:', '30min'],
                ['Base Weight:', '15kg'],
                ['Add KM:', '5km'],
                ['Add Min:', '10Rs'],
                ['Approx KM:', '25km']
              ].map(([label, value], index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '17px',
                  }}
                >
                  <strong
                    style={{
                      color: '#89339C',
                      fontSize: '18px',
                      width: '160px',
                      minWidth: '160px',
                    }}
                  >
                    {label}
                  </strong>
                  <span style={{ fontSize: '17px' }}>{value}</span>
                </div>
              ))}
            </div>
          </Content>

          <Footer style={{ padding: '20px 30px' }}>
            <h2 style={{ textAlign: "left" }} >Approx Fare : <b style={{ marginLeft: "30px", fontSize: "24px" }}>2000</b></h2>
          </Footer>
        </Form>
      </FareEstimateContainer>

      <BookingHistoryContainer>
        <StyledCard
          title="📖 Booking History"
          styles={{ header: cardHeaderStyle }}
        >
          <StyledTable
            columns={bookingColumns.map((col) => ({
              ...col,
              onHeaderCell: () => ({ style: headerCellStyle }),
            }))}
            dataSource={bookingHistoryData.slice(0, 3)}
            bordered
            pagination={false}
          />
        </StyledCard>

        <StyledCard
          title="💳 Available Cab"
          styles={{ header: cardHeaderStyle }}
        >
          <StyledTable
            columns={availableColumns.map((col) => ({
              ...col,
              onHeaderCell: () => ({ style: headerCellStyle }),
            }))}
            dataSource={availableCardsData.slice(0, 3)}
            bordered
            pagination={false}
          />
          <MoreButton type="primary" ghost onClick={() => setShowFullDiv(true)}>
            Show More
          </MoreButton>
        </StyledCard>
      </BookingHistoryContainer>

      <Modal
        title={
          <div style={{
            width: "100%",
            gap: '10px',
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#89339C',
            textAlign: "center"
          }}>
            <CarOutlined style={{ fontSize: '28px', marginRight: "10px" }} />
            Available Cab
          </div>
        }
        visible={showFullDiv}
        onCancel={() => setShowFullDiv(false)}
        footer={null}
        width={800}
        style={{ textAlign: 'center' }}
      >
        <Table
          columns={availableColumns.map(col => ({
            ...col,
            align: 'center',
            onHeaderCell: () => ({
              style: {
                backgroundColor: 'rgb(137, 67, 154)',
                color: '#fff',
                letterSpacing: '1px',
                fontWeight: 'bold',
                textAlign: 'center',
              },
            }),
          }))}
          dataSource={availableCardsData}
          bordered
        />
      </Modal>

    </ResponsiveDiv>
  );
};

export default RefactoredBookingForm;