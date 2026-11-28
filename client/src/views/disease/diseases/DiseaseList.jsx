import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import { DownOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../../../utils/api";
import Disease from "./Disease";
import DiseaseEdit from "./DiseaseEdit";
// import DiseaseTemplates from "../../components/doctemplates/excel/DiseaseTemplate";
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
const DiseaseList = () => {
  const [diseaseAddView, setDiseaseAddView] = useState(false);
  const [diseaseEditView, setDiseaseEditView] = useState(false);
  const [diseaseDeleteView, setDiseaseDeleteView] = useState(false);
  const [diseaseID, setDiseaseID] = useState();
  const [diseaseDeleteID, setDiseaseDeleteID] = useState();
  const [storeDisease, setStoreDisease] = useState([]);
  const searchData = () => {
    api.get("disease").then((response) => {
      // console.log(response.data.data)
      setStoreDisease(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key == "edit") {
      setDiseaseID(record.id);
      setDiseaseEditView(true);
    } else if (key === "delete") {
      setDiseaseDeleteView(true);
      setDiseaseDeleteID(record.id);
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
      key: "disease_name",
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
        .delete(`disease/${id}`)
        .then(() => {
          setDiseaseDeleteView(false);
          const newDisease = storeDisease
            .filter((disease) => disease.id !== id)
            .map((disease) => disease);
          setStoreDisease(newDisease);
          message.success("Disease deleted successfully");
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
    // DiseaseTemplates(data);
  };
  return (
    <div className=" ">
      <h1 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap">This is disease table list </h1>
      <Divider className="p-1 m-1"/>
      {diseaseAddView && (
        <Modal
          title="Add Disease"
          footer={null}
          open={diseaseAddView}
          onCancel={() => setDiseaseAddView(false)}>
          <Disease
            storeDisease={storeDisease}
            setStoreDisease={setStoreDisease}
            setDiseaseAddView={setDiseaseAddView}
            // searchData={searchData}
          />
        </Modal>
      )}

      {diseaseEditView && (
        <Modal
          title="Edit Disease"
          footer={null}
          open={diseaseEditView}
          onCancel={() => setDiseaseEditView(false)}>
          <DiseaseEdit
            storeDisease={storeDisease}
            setStoreDisease={setStoreDisease}
            diseaseID={diseaseID}
            setDiseaseEditView={setDiseaseEditView}
          />
        </Modal>
      )}
      {diseaseDeleteView && (
        <Modal
          open={diseaseDeleteView}
          title="Delete disease"
          onCancel={() => {
            setDiseaseDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this disease?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(diseaseDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setDiseaseDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setDiseaseAddView(true)} className="mb-4">
        Add Disease
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storeDisease)}
        className="mb-4 ml-5">
        Export To Excel
      </Button>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeDisease}
        pagination={false}
      />
    </div>
  );
};

export default DiseaseList