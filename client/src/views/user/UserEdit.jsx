import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import { Button, Form, Select, message } from "antd";

const UserEdit = ({ userID, setUserEditView, storeUsers, setStoreUsers }) => {
  const [form] = useForm();
  const handleEdit = (values) => {
    const updatedUser = { id: userID,...values };
    const updatedUsers = storeUsers.map((User) =>
      User.id === updatedUser.id ? {...User,...updatedUser} : User
    );
    api.patch(`users/${userID}`, updatedUser).then(() => {
      setStoreUsers(updatedUsers);
      setUserEditView(false);
      message.success("User updated successfully");
    });
  };
  return (
    <div>
      <div className="">
        <div className=" w-full flex Users-center justify-center">
          <Form
            onFinish={handleEdit}
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            form={form}>
            <Form.Item
                name="role"
                label="role"
                rules={[
                    {
                    required: true,
                    message: "Please enter a role",
                    },
                ]}>
                <Select
                  style={{width:250}}
                  showSearch
                  optionFilterProp="children"
                  placeholder="Dropdown item name">
                  <Option key={"admin"} value={"admin"}>{ "Admin"}</Option>
                  <Option key={"user"} value={"user"}>{ "User"}</Option>
                </Select>
            </Form.Item>
            <Form.Item className="flex items-center justify-center">
               <Button htmlType="submit" className="mr-5 mt-3">Submit</Button>
               <Button onClick={() => setUserEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default UserEdit;
