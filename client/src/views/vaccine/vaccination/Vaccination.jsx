import React from 'react'

import { Button, Form, Input, InputNumber, DatePicker, message } from "antd";
import { useState } from "react";
import api from "../../../utils/api";
import dayjs from "dayjs";

const Vaccination = ({
  storeVaccination,
  setStoreVaccination,
  setVaccinationAddView,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      const data = {
        name: values.name,
        description: values.description,
        quantity: values.quantity,
        date: values.date.format("YYYY-MM-DD"),
      };

      const response = await api.post("vaccination", data);

      message.success("Vaccination added successfully!");

      // Update the vaccination table
      setStoreVaccination([
        ...storeVaccination,
        response.data.data,
      ]);

      form.resetFields();
      setVaccinationAddView(false);

    } catch (error) {
      message.error(
        error.response?.data?.message ||
        "Failed to add vaccination!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        autoComplete="off"
      >
        {/* Vaccination Name */}
        <Form.Item
          label="Vaccination Name"
          name="name"
          rules={[
            {
              required: true,
              message: "Please enter vaccination name!",
            },
          ]}
        >
          <Input placeholder="Enter vaccination name" />
        </Form.Item>

        {/* Description */}
        <Form.Item
          label="Description"
          name="description"
          rules={[
            {
              required: true,
              message: "Please enter description!",
            },
          ]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Enter vaccination description"
          />
        </Form.Item>

        {/* Quantity */}
        <Form.Item
          label="Quantity"
          name="quantity"
          rules={[
            {
              required: true,
              message: "Please enter quantity!",
            },
          ]}
        >
          <InputNumber
            min={1}
            className="w-full"
            placeholder="Enter quantity"
          />
        </Form.Item>

        {/* Expiration Date */}
        <Form.Item
          label="Expiration Date"
          name="date"
          rules={[
            {
              required: true,
              message: "Please select expiration date!",
            },
          ]}
        >
          <DatePicker
            className="w-full"
            format="YYYY-MM-DD"
            placeholder="Select expiration date"
          />
        </Form.Item>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <Button
            onClick={() => setVaccinationAddView(false)}
          >
            Cancel
          </Button>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
          >
            Save Vaccination
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Vaccination;
