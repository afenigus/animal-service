import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import { DownOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../../../utils/api";
import Deworming from "./Deworming";
import DewormingEdit from "./DewormingEdit";
// import DewormingTemplates from "../../components/doctemplates/excel/DewormingTemplate";
const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];
const DewormingList = () => {
  const [dewormingAddView, setDewormingAddView] = useState(false);
  const [dewormingEditView, setDewormingEditView] = useState(false);
  const [dewormingDeleteView, setDewormingDeleteView] = useState(false);
  const [dewormingID, setDewormingID] = useState();
  const [dewormingDeleteID, setDewormingDeleteID] = useState();
  const [storeDeworming, setStoreDeworming] = useState([]);
  const searchData = () => {
    api.get("deworming").then((response) => {
      // console.log(response.data.data)
      setStoreDeworming(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key == "edit") {
      setDewormingID(record.id);
      setDewormingEditView(true);
    } else if (key === "delete") {
      setDewormingDeleteView(true);
      setDewormingDeleteID(record.id);
    }
  };
  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "deworming_name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "qty",
    },
    {
      title: "Exp.Date",
      dataIndex: "date",
      key: "dewormingDate",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      render: (_, record) => (
        <Dropdown
          menu={{
            items,
            onClick: (value) => onClick(value, record),
          }}>
          <button className="bg-[#f0f0f0] py-2 px-4 flex items-center justify-center border border-gray-200 rounded ">
            Action <DownOutlined width={10} className="ml-1 text-[0.65rem]" />
          </button>
        </Dropdown>
      ),
    },
  ];
  const handleDelete = async (id) => {
    try {
      console.log(id, "delete record id");
      api
        .delete(`deworming/${id}`)
        .then(() => {
          setDewormingDeleteView(false);
          const newDeworming = storeDeworming
            .filter((deworming) => deworming.id !== id)
            .map((deworming) => deworming);
          setStoreDeworming(newDeworming);
          message.success("Deworming deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this Item!");
          setItemDeleteView(false);
        });
    } catch (err) {
      // console.log(err);
    }
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    // console.log(data, "print data");
    // DewormingTemplates(data);
  };
  return (
    <div className=" ">
      <h1 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap">This is deworming table list </h1>
      <Divider className="p-1 m-1"/>
      {dewormingAddView && (
        <Modal
          title="Add Deworming"
          footer={null}
          open={dewormingAddView}
          onCancel={() => setDewormingAddView(false)}>
          <Deworming
            storeDeworming={storeDeworming}
            setStoreDeworming={setStoreDeworming}
            setDewormingAddView={setDewormingAddView}
            // searchData={searchData}
          />
        </Modal>
      )}

      {dewormingEditView && (
        <Modal
          title="Edit Deworming"
          footer={null}
          open={dewormingEditView}
          onCancel={() => setDewormingEditView(false)}>
          <DewormingEdit
            storeDeworming={storeDeworming}
            setStoreDeworming={setStoreDeworming}
            dewormingID={dewormingID}
            setDewormingEditView={setDewormingEditView}
          />
        </Modal>
      )}
      {dewormingDeleteView && (
        <Modal
          open={dewormingDeleteView}
          title="Delete deworming"
          onCancel={() => {
            setDewormingDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this deworming?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(dewormingDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setDewormingDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setDewormingAddView(true)} className="mb-4">
        Add Deworming
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storeDeworming)}
        className="mb-4 ml-5">
        Export To Excel
      </Button>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeDeworming}
        pagination={false}
      />
    </div>
  );
};

export default DewormingList