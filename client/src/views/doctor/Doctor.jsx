import React from 'react'
import { Button, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import { useEffect, useRef, useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput, {isValidPhoneNumber} from "react-phone-number-input";

const Doctor = ({
  setDoctorAddView,
  storeDoctor,
  setStoreDoctor,
  searchData,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const handleFinish = (values) => {
    // console.log(values, "values");
    api
      .post("doctor", values)
      .then((response) => {
        if (response.status === 201) {
          message.success("Doctor added successfully!");
          setStoreDoctor([...storeDoctor, values]);
          // setDoctorAddView(false);
          form.resetFields();

          searchData();
          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }

        // console.log(response, "response from doctor view");
      })
      .catch((err) => {
        // setDoctorAddView(false);
      })
      .finally(() => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div className=" w-full flex items-center justify-center">
      <Form
        onFinish={handleFinish}
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        form={form}>
        <Form.Item
          name="firstName"
          label="Doctor Name"
          rules={[
            {
              required: true,
              message: "please enter doctor name",
            },
          ]}>
          <Input
            ref={inputRef}
            autoFocus={isInputFocused}
            onFocus={() => setIsInputFocused(false)}
            placeholder="Enter doctor name"
          />
        </Form.Item>
        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[
            {
              required: true,
              message: "please enter doctor name",
            },
          ]}>
          <Input type="text" placeholder="name" />
        </Form.Item>
        <Form.Item
          name="phoneNumber"
          label="Phone Number"
          rules={[
            {
              required: true,
              message: "Please enter phone number",
            },
            {
              validator: (_, value) => {
                if (!value || isValidPhoneNumber(value)) {
                  return Promise.resolve();
                }

                return Promise.reject(
                  new Error("Please enter a valid phone number")
                );
              },
            },
          ]}
        >
          <PhoneInput
            placeholder="Enter phone number"
            countries={["ET"]}
            addInternationalOption={false}
            defaultCountry="ET"
            className="newp"
            limitMaxLength
            focusInputOnCountrySelection
          />
        </Form.Item>
        <Form.Item name="location" label="Location">
          <Input type="location" placeholder="location" />
        </Form.Item>
        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5 mt-3">
            Submit
          </Button>
          <Button onClick={() => setDoctorAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Doctor;
