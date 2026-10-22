import { Divider, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import UserEdit from "./UserEdit";
import api from "../../utils/api";

const UserList = () => {
  const [userEditView, setUserEditView] = useState(false);
  const [userDeleteView, setUserDeleteView] = useState(false);
  const [userID, setUserID] = useState();
  const [userDeleteID, setUserDeleteID] = useState();
  const [storeUsers, setStoreUsers] = useState([]);
  const searchData = () => {
    api.get("users").then((response) => {
      setStoreUsers(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);
  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    {
      title: "User name",
      dataIndex: "userName",
      key: "Names",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "Makes",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "Models",
    },
    {
      title: "role",
      dataIndex: "role",
      key: "uom",
    },
    {
      title: "action",
      dataIndex: "action",
      render: (_, record) =>
        {
         return  <button onClick={()=>{
            setUserID(record.id);
            console.log("idididid",record.id);
            setUserEditView(true);
         }
         }  className="bg-[#f0f0f0] py-0 px-4 flex items-center justify-center border border-gray-200 rounded ">
              Edit 
            </button>
        },
    },
  ];
  const handleDelete = async (id) => {
    try {
      api
        .delete(`users/${id}`)
        .then((response) => {
          setUserDeleteView(false);
          const newUser = storeUsers
            .filter((user) => user.id !== id)
            .map((user) => user);
          setStoreUsers(newUser);
          message.success("User deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this User!");
          setUserDeleteView(false);
        });
    } catch (err) {
      // console.log(err);
    }
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">This is user table list</h1>
      <Divider className="p-1 m-1"/>
      {/* {userAddView && (
        <Modal
          title="Add user"
          footer={null}
          open={userAddView}
          onCancel={() => setUserAddView(false)}>
          <User
            storeUsers={storeUsers}
            setStoreUsers={setStoreUsers}
            setUserAddView={setUserAddView}
            searchData={searchData}
          />
        </Modal>
      )} */}
      {userEditView && (
        <Modal
          title="Edit User"
          footer={null}
          open={userEditView}
          onCancel={() => setUserEditView(false)}>
          <UserEdit
            storeUsers={storeUsers}
            setStoreUsers={setStoreUsers}
            userID={userID}
            setUserEditView={setUserEditView}
          />
        </Modal>
      )}
      {userDeleteView && (
        <Modal
          open={userDeleteView}
          title="Delete purchase"
          onCancel={() => {
            setUserDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this user?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(userDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setUserDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        pagination={false}
        dataSource={storeUsers}
      />
    </div>
  );
};

export default UserList;