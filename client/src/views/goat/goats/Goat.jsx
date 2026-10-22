import { Button, DatePicker, Form, Input, InputNumber, message, Select } from "antd";
import dayjs from "dayjs";
import api from "../../../utils/api";

const Goat  = ({ setGoatAddView, fetchData }) => {
  const [form] = Form.useForm();
  const { Option } = Select;
  const onFinish = async (values) => {
    try {
      const formattedDate = values.date?.isValid?.()
        ? values.date.format("YYYY-MM-DD")
        : null;

      if (!formattedDate) {
        message.error("Invalid date selected");
        return;
      }

      const payload = {
        ...values,
        date: formattedDate, // ✅ Correct format for database
      };

      await api.post("goat", payload);
      message.success("Goat record added successfully");

      setGoatAddView(false);
      fetchData();
    } catch  {
      // console.error(err);
      message.error("Failed to add goat record");
    }
  };
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{
        date: dayjs(), // Default date = today
      }}
    >
    <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="Date"
          name="date"
          rules={[{ required: true, message: "Please select a date" }]}
        >
          <DatePicker format="DD/MM/YYYY" className="w-full" />
        </Form.Item>
      </div>
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="Receiving No"
          name="receivingNumber"
          rules={[{ required: true, message: "Please input receiving number" }]}
        >
          <Input placeholder="receiving number"/>
        </Form.Item>
      </div>
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="Received From"
          name="receivedFrom"
          rules={[{ required: true, message: "Please input source" }]}
        >
          <Input placeholder="receiving from"/>
        </Form.Item>
      </div>
    </div>
    <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
      <div className="w-full md:w-1/2  borer borer-purple-900">
        <Form.Item
          label="Bank Account"
          name="bankAccount"
          rules={[{ required: true, message: "Please input bank account" }]}
        >
          <Select
            showSearch
            optionFilterProp="children"
            placeholder="Select one account"
          >
            <Option value="1119523000111">BIB (1119523000111)</Option>
            <Option value="1000629582022">CBE (1000629582022)</Option>
            <Option value="1000688262438">CBE NOOR (1000688262438)</Option>
            <Option value="2000920484977">Berhan (2000920484977)</Option>
            <Option value="1142210381085027">Zemen (1142210381085027)</Option>
          </Select>
        </Form.Item>
      </div>
      <div className="w-full md:w-1/2  borer borer-purple-900">
        <Form.Item
          label="Amount"
          name="amount"
          rules={[{ required: true, message: "Please input amount" }]}
        >
          <InputNumber placeholder="amount" className="w-full" min={0} />
        </Form.Item>
      </div>
    </div>
    <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="R.F. Number"
          name="referenceNumber"
          rules={[{ required: true, message: "Please input reference number" }]}
        >
          <Input placeholder="reference number"/>
        </Form.Item>
      </div>
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="F.S. Number"
          name="fsNumber"
          // rules={[{ required: true, message: "Please input F.S. Number" }]}
        >
          <Input placeholder="F.S. Number"/>
        </Form.Item>
      </div>
      <div className="w-full md:w-1/3  borer borer-purple-900">
        <Form.Item
          label="Reason"
          name="reason"
          rules={[{ required: true, message: "Please input reason" }]}
        >
          {/* <Input placeholder="reason"/> */}
          <Select
            showSearch
            optionFilterProp="children"
            placeholder="Select reason"
          >
            <Option value="Advanced Payment">Advanced Payment</Option>
            <Option value="Cash Sales">Cash Sales</Option>
            <Option value="Credit Sales">Credit Sales</Option>
            <Option value="CPO Return">CPO Return</Option>
            <Option value="beginning balance">Beginning Balance</Option>
            <Option value="bank to bank transfer"> Bank to Bank Transfer</Option>
            <Option value="from BIB"> From BIB</Option>
            <Option value="from CBE"> From CBE</Option>
            <Option value="from CBE NOOR"> From CBE NOOR</Option>
            <Option value="from Berhan Bank"> From Berhan Bank</Option>
            <Option value="from Zemen Bank"> From Zemen Bank</Option>
          </Select>
        </Form.Item>
      </div>
    </div>
      {/* <Form.Item className="flex justify-end">
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item> */}
      <Form.Item className="flex items-center justify-center">
        <Button htmlType="submit" className="mr-5">
          Submit
        </Button>
        <Button onClick={() => setGoatAddView(false)}>Close</Button>
      </Form.Item>
    </Form>
  );
}

export default Goat
