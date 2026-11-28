import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import { DownOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../../../utils/api";
import Emrg from "./Emrg";
import EmrgEdit from "./EmrgEdit";
// import EmrgTemplates from "../../components/doctemplates/excel/EmrgTemplate";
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
const EmrgList = () => {
  const [emrgAddView, setEmrgAddView] = useState(false);
  const [emrgEditView, setEmrgEditView] = useState(false);
  const [emrgDeleteView, setEmrgDeleteView] = useState(false);
  const [emrgID, setEmrgID] = useState();
  const [emrgDeleteID, setEmrgDeleteID] = useState();
  const [storeEmrg, setStoreEmrg] = useState([]);
  const searchData = () => {
    api.get("emrg").then((response) => {
      // console.log(response.data.data)
      setStoreEmrg(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key == "edit") {
      setEmrgID(record.id);
      setEmrgEditView(true);
    } else if (key === "delete") {
      setEmrgDeleteView(true);
      setEmrgDeleteID(record.id);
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
      title: "Disease",
      dataIndex: "disease",
      key: "disease",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Symptoms",
      dataIndex: "symptoms",
      key: "symptom",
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
        .delete(`emrg/${id}`)
        .then(() => {
          setEmrgDeleteView(false);
          const newEmrg = storeEmrg
            .filter((emrg) => emrg.id !== id)
            .map((emrg) => emrg);
          setStoreEmrg(newEmrg);
          message.success("Emrg deleted successfully");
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
    // EmrgTemplates(data);
  };
  return (
    <div className=" ">
      <h1 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap">This is emrg table list </h1>
      <Divider className="p-1 m-1"/>
      {emrgAddView && (
        <Modal
          title="Add Emrg"
          footer={null}
          open={emrgAddView}
          onCancel={() => setEmrgAddView(false)}>
          <Emrg
            storeEmrg={storeEmrg}
            setStoreEmrg={setStoreEmrg}
            setEmrgAddView={setEmrgAddView}
            // searchData={searchData}
          />
        </Modal>
      )}

      {emrgEditView && (
        <Modal
          title="Edit Emrg"
          footer={null}
          open={emrgEditView}
          onCancel={() => setEmrgEditView(false)}>
          <EmrgEdit
            storeEmrg={storeEmrg}
            setStoreEmrg={setStoreEmrg}
            emrgID={emrgID}
            setEmrgEditView={setEmrgEditView}
          />
        </Modal>
      )}
      {emrgDeleteView && (
        <Modal
          open={emrgDeleteView}
          title="Delete emrg"
          onCancel={() => {
            setEmrgDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this emrg?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(emrgDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setEmrgDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setEmrgAddView(true)} className="mb-4">
        Add Emrg
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storeEmrg)}
        className="mb-4 ml-5">
        Export To Excel
      </Button>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeEmrg}
        pagination={false}
      />
    </div>
  );
};

export default EmrgList