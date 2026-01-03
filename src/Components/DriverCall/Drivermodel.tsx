import { Button, Col, Form, Input, Modal, Row, Select } from "antd";
import React, { useEffect } from "react";
import dayjs from "dayjs";

const { Option } = Select;

interface DrivermodelProps {
  isModalOpen: boolean;
  handleModalCancel: () => void;
  onFinish: (values: any) => void;
}

const Drivermodel: React.FC<DrivermodelProps> = ({
  isModalOpen,
  handleModalCancel,
  onFinish,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      Date: dayjs().format("YYYY-MM-DD"),
    });
  }, [form]);

  return (
    <Modal
      title={
        <div
          style={{
            textAlign: "center",
            fontWeight: 600,
            fontSize: "18px",
            color: "#004aad",
          }}
        >
          Add Record
        </div>
      }
      open={isModalOpen}
      onCancel={() => {
        handleModalCancel();
        form.resetFields();
      }}
      footer={null}
      centered
      className="Add_title"
      bodyStyle={{
        borderRadius: 12,
        border: "2px solid #1890ff",
        padding: "24px 32px",
      }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
          onFinish(values);
          form.resetFields();
        }}
        style={{ marginBottom: "0px" }}
      >
        <Row
          style={{ margin: "20px 0 15px 0", paddingTop: "15px" }}
          gutter={20}
        >
          <Col span={12}>
            <Form.Item
              name="cabId"
              rules={[{ required: true, message: "Please enter Cab ID" }]}
            >
              <Input
                maxLength={10}
                placeholder="Enter Cab ID"
                style={{ height: "45px" }}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="Drivername"
              rules={[{ required: true, message: "Driver name is required" }]}
            >
              <Input
                placeholder="Enter Driver Name"
                style={{ height: "45px" }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={20} style={{ marginBottom: "15px" }}>
          <Col span={12}>
            <Form.Item
              name="Date"
              rules={[{ required: true, message: "Please select a date" }]}
            >
              <Input type="date" readOnly style={{ height: "45px" }} />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="reason"
              rules={[{ required: true, message: "Please select a reason" }]}
            >
              <Select
                placeholder="Select Reason"
                size="large"
                style={{
                  width: "100%",
                  height: "45px",
                  marginLeft: "-10px",
                }}
                showSearch
                optionFilterProp="children"
                filterOption={(input, option) =>
                  (option?.children as unknown as string)
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
              >
                <Option value="need_logout">Need logout</Option>
                <Option value="permission_request">Permission request</Option>
                <Option value="payment_issue">Payment issue</Option>
                <Option value="intercity">Intercity</Option>
                <Option value="request_for_trip">Request for the trip</Option>
                <Option value="location_change">Location change</Option>
                <Option value="over_load">Over load</Option>
                <Option value="waiting_for_closing">Waiting for closing</Option>
                <Option value="need_trip_charge">Need trip charge</Option>
                <Option value="long_trip">Long trip</Option>
                <Option value="login_issue">Login issue</Option>
                <Option value="trip_change">Trip change</Option>
                <Option value="otp_issue">OTP issue</Option>
                <Option value="amount_received">Amount received</Option>
                <Option value="vehicle_issue">Vehicle issue</Option>
                <Option value="trip_cancel">Trip cancel</Option>
                <Option value="others">Others</Option>
                <Option value="trip_details">Trip details</Option>
                <Option value="need_login">Need Login</Option>
                <Option value="otp_request">OTP Request</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="remark">
          <Input.TextArea
            rows={3}
            placeholder="Enter remarks"
            allowClear
            style={{ borderRadius: 8, height: "80px" }}
          />
        </Form.Item>

        <Form.Item>
          <div style={{ textAlign: "center" }}>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                padding: "10px 40px",
                borderRadius: "20px",
                backgroundColor: "rgba(0, 140, 255, 1)",
              }}
            >
              Submit
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default Drivermodel;
