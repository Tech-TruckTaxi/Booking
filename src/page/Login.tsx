import React, { useState, useEffect } from "react";
import { Button, Form, Input, Col, message, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { LockOutlined, LoginOutlined, UserOutlined } from "@ant-design/icons";
import { InputOTP } from "antd-input-otp";
import "../style/Login.css";

const { Title, Text } = Typography;

type FieldType = {
  username?: string;
  password?: string;
};

const Login: React.FC<{
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ setIsLoggedIn }) => {
  const [form] = Form.useForm();
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [value, setValue] = useState<string[]>([]);
  const [isPasswordCorrect, setIsPasswordCorrect] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hasErrors = form
      .getFieldsError()
      .some(({ errors }) => errors.length > 0);
    const hasTouched = form.isFieldsTouched(true);
    setIsFormValid(hasTouched && !hasErrors);
  }, [form]);

  const handleOtpSubmit = () => {
    const finalOtp = value.join("");

    if (finalOtp === generatedOtp) {
      message.success("Login successful!");

      localStorage.setItem("isLoggedIn", "true");

      const values = form.getFieldsValue();
      localStorage.setItem(
        "userCredentials",
        JSON.stringify({
          username: values.username,
          password: values.password,
        })
      );

      setIsLoggedIn(true);
      navigate("/dashboard", { replace: true });
    } else {
      setOtpError("Invalid OTP.");
    }
  };

  const handleFinish = (otp?: string[]) => {
    const payload = otp || value;
    const finalOtp = payload.join("");
    if (finalOtp === generatedOtp) {
      handleOtpSubmit();
    } else {
      message.error("Invalid OTP");
    }
  };

  const onFinish = (values: FieldType) => {
    const { username, password } = values;

    if (username === "Kanna" && password === "12345@") {
      const otpValue = "012345";
      setGeneratedOtp(otpValue);
      setOtpError("");
      setIsOtpVisible(true);
      setIsPasswordCorrect(true);
    } else {
      setOtpError("Invalid username or password.");
      setIsPasswordCorrect(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Col xs={24} sm={18} md={12} lg={8} xl={6}>
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "40px 30px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <LoginOutlined style={{ fontSize: "28px", color: "#1890ff" }} />
            <Title level={2} style={{ marginTop: 8, color: "#1890ff" }}>
              Login In
            </Title>
            <Text type="secondary">Please enter your credentials</Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            onFieldsChange={() => {
              const hasErrors = form
                .getFieldsError()
                .some(({ errors }) => errors.length > 0);
              const hasTouched = form.isFieldsTouched(true);
              setIsFormValid(hasTouched && !hasErrors);
            }}
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "Please input your username!" },
                { pattern: /^[A-Za-z]+$/, message: "Only letters allowed!" },
              ]}
            >
              <Input
                size="large"
                placeholder="Enter your username"
                prefix={<UserOutlined />}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
                {
                  pattern: /^[A-Za-z0-9@#$%^&*!]{6,12}$/,
                  message: "6-12 characters required",
                },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter your password"
                prefix={<LockOutlined />}
              />
            </Form.Item>

            {!isOtpVisible && (
              <Button type="primary" htmlType="submit" block size="large">
                Sign In
              </Button>
            )}
          </Form>

          {isOtpVisible && (
            <>
              <InputOTP
                length={6}
                value={value}
                onChange={(val) => setValue([...val])}
                autoSubmit={handleFinish}
              />
              <Button
                type="primary"
                block
                size="large"
                onClick={handleOtpSubmit}
                disabled={value.length !== 6}
                style={{ marginTop: 16 }}
              >
                Submit OTP
              </Button>
            </>
          )}

          {otpError && <Text type="danger">{otpError}</Text>}
        </div>
      </Col>
    </div>
  );
};

export default Login;
