
import { Button, Form, Input, message } from "antd";
import { useState } from "react";
import api from "../../../utils/api";

const { TextArea } = Input;

const Disease = ({
  storeDisease,
  setStoreDisease,
  setDiseaseAddView,
}) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      const response = await api.post("disease", values);

      const newDisease = response.data.data;

      setStoreDisease((prev) => [...prev, newDisease]);

      message.success("Disease added successfully!");

      form.resetFields();
      setDiseaseAddView(false);
    } catch (error) {
      message.error(
        error.response?.data?.message ||
        "Failed to add disease!"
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
        <Form.Item
          label="Disease Name"
          name="name"
          rules={[
            {
              required: true,
              message: "Please enter disease name!",
            },
          ]}
        >
          <Input placeholder="Enter disease name" />
        </Form.Item>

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
          <TextArea
            rows={3}
            placeholder="Enter disease description"
          />
        </Form.Item>

        <Form.Item
          label="Symptoms"
          name="symptoms"
          rules={[
            {
              required: true,
              message: "Please enter symptoms!",
            },
          ]}
        >
          <TextArea
            rows={4}
            placeholder="Enter disease symptoms"
          />
        </Form.Item>

        <div className="flex justify-end gap-3">
          <Button
            onClick={() => setDiseaseAddView(false)}
          >
            Cancel
          </Button>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
          >
            Save Disease
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Disease;
