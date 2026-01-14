import React from "react";
import axios from "axios";
import { Form, Input, Button } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const Registerstr = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await axios.post(`${API_URL}/register`, {
        username: values.username,
        password: values.password,
      });

      navigate("/");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Register failed";
      console.log(msg);
    }
  };

  return (
    <Form name="register" style={{ maxWidth: 360 }} onFinish={onFinish}>
      <Form.Item
        name="username"
        rules={[{ required: true, message: "Please input your Username!" }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Username" />
      </Form.Item>

      <Form.Item
        name="password"
        rules={[{ required: true, message: "Please input your Password!" }]}
        hasFeedback
      >
        <Input.Password prefix={<LockOutlined />} placeholder="Password" />
      </Form.Item>

      <Form.Item
        name="confirm"
        dependencies={["password"]}
        hasFeedback
        rules={[
          { required: true, message: "Please confirm your password!" },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("Passwords do not match"));
            },
          }),
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="Confirm password" />
      </Form.Item>

      <Form.Item>
        <Button block type="primary" htmlType="submit">
          Register
        </Button>

        <div style={{ marginTop: 16, textAlign: "center" }}>
          or <Link to="/">Login now!</Link>
        </div>
      </Form.Item>
    </Form>
  );
};

export default Registerstr;
